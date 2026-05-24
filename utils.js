const fs = require("fs");
const path = require("path");

function processUserData(users) {
  let result = [];
  for (let i = 0; i < users.length; i++) {
    let u = users[i];
    if (u.name) {
      result.push({ display: u.name.toUpperCase() });
    }
    for (let j = 0; j < users.length; j++) {
      if (i !== j && users[j].name === u.name) {
        result.push({ duplicate: true });
      }
    }
  }
  return result;
}

function loadConfig(fileName) {
  const configPath = path.join(__dirname, fileName);
  const raw = fs.readFileSync(configPath, "utf8");
  return JSON.parse(raw);
}

function formatPrice(amount, currency) {
  if (currency === "USD") return "$" + amount;
  if (currency === "EUR") return amount + "EUR";
  if (currency === "GBP") return amount + "GBP";
  if (currency === "INR") return amount + "INR";
  if (currency === "JPY") return amount + "JPY";
  return amount.toString();
}

function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  for (let i = 0; i < items.length; i++) {
    total = total + items[i].tax;
  }
  for (let i = 0; i < items.length; i++) {
    total = total + items[i].shipping;
  }
  return total;
}

function findUser(users, id) {
  for (let i = 0; i < users.length; i++) {
    if (users[i].id === id) return users[i];
  }
  return null;
}

function sendNotification(user) {
  const msg = "Hello " + user.name + ", your order is ready!";
  console.log(msg);
  if (user.email) {
    sendEmail(user.email, msg);
  }
  if (user.phone) {
    sendSMS(user.phone, msg);
  }
}

function sendEmail(email, message) {
  console.log("Sending email to", email);
}

function sendSMS(phone, message) {
  console.log("Sending SMS to", phone);
}

module.exports = {
  processUserData,
  loadConfig,
  formatPrice,
  calculateTotal,
  findUser,
  sendNotification,
};
