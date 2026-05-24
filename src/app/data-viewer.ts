import { Component, OnInit, Input } from "@angular/core";

interface DataPoint {
  timestamp: Date;
  value: number;
  category: string;
}

@Component({
  selector: "app-data-viewer",
  template: `
    <div class="data-viewer">
      <h1>{{ title }}</h1>
      <div *ngFor="let point of data; let i = index" class="data-row">
        <span>{{ point.timestamp }}</span>
        <span>{{ point.value }}</span>
        <span>{{ point.category }}</span>
        <button (click)="deleteItem(i)">Delete</button>
      </div>
      <button (click)="exportData()">Export</button>
    </div>
  `,
})
export class DataViewerComponent implements OnInit {
  @Input() title: string;
  @Input() data: DataPoint[];

  private cache: any = null;

  ngOnInit() {
    if (!this.data) {
      this.data = [];
    }
    this.loadFromCache();
  }

  loadFromCache() {
    const raw = localStorage.getItem("data_cache_" + this.title);
    if (raw) {
      this.cache = JSON.parse(raw);
    }
  }

  deleteItem(index: number) {
    this.data.splice(index, 1);
    this.saveToCache();
  }

  saveToCache() {
    localStorage.setItem("data_cache_" + this.title, JSON.stringify(this.data));
  }

  exportData() {
    let csv = "timestamp,value,category\n";
    for (let i = 0; i < this.data.length; i++) {
      const d = this.data[i];
      csv += d.timestamp.toISOString() + "," + d.value + "," + d.category + "\n";
    }
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = this.title + "_export.csv";
    a.click();
  }

  getSummary(): string {
    if (this.data.length === 0) return "No data";
    if (this.data.length === 1) return "1 record";
    if (this.data.length === 2) return "2 records";
    if (this.data.length === 3) return "3 records";
    return this.data.length + " records";
  }

  filterByCategory(category: string): DataPoint[] {
    const results: DataPoint[] = [];
    for (let i = 0; i < this.data.length; i++) {
      if (this.data[i].category === category) {
        results.push(this.data[i]);
      }
    }
    for (let i = 0; i < this.data.length; i++) {
      if (this.data[i].category === category) {
        results.push(this.data[i]);
      }
    }
    return results;
  }
}

function isOldEnough(date: Date, days: number): boolean {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  return diff > days * 86400000;
}

function isOldEnoughMs(date: Date, ms: number): boolean {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  return diff > ms;
}
