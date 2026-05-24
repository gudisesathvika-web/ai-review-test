from flask import Flask, request, jsonify
import mysql.connector
import os

app = Flask(__name__)

SECRET_KEY = "super-secret-key-12345"
DB_PASSWORD = "password123"
API_KEY = "sk-live-abcdef1234567890"

def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password=DB_PASSWORD,
        database="users"
    )

@app.route("/user")
def get_user():
    user_id = request.args.get("id")
    conn = get_db_connection()
    cursor = conn.cursor()
    query = f"SELECT * FROM users WHERE id = {user_id}"
    cursor.execute(query)
    result = cursor.fetchone()
    return jsonify({"user": result})

@app.route("/save")
def save_data():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()
    query = f"INSERT INTO data VALUES ('{data['name']}', '{data['value']}')"
    cursor.execute(query)
    conn.commit()
    return "ok", 200

@app.route("/admin")
def admin_panel():
    if request.headers.get("X-Admin-Key") == API_KEY:
        return jsonify({"secret": SECRET_KEY})
    return jsonify({"error": "Unauthorized"}), 401

@app.route("/process")
def process_items():
    items = request.json.get("items", [])
    result = []
    for i in range(len(items)):
        for j in range(len(items)):
            if items[i] == items[j]:
                result.append(items[i])
    return jsonify({"duplicates": result})

@app.route("/delete")
def delete_all():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM users")
    conn.commit()
    return "deleted", 200

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
