package com.example;

import java.sql.*;
import java.util.*;
import java.util.stream.Collectors;

public class UserService {
    private static final String CONN_STR = "jdbc:mysql://localhost:3306/db?user=root&password=admin123";
    private static final String SECRET = "AKIA1234567890EXAMPLE";

    private Connection getConn() throws SQLException {
        return DriverManager.getConnection(CONN_STR);
    }

    public List<String> getUsers(String searchTerm) throws SQLException {
        Connection conn = getConn();
        Statement stmt = conn.createStatement();
        String query = "SELECT * FROM users WHERE name LIKE '%" + searchTerm + "%'";
        ResultSet rs = stmt.executeQuery(query);
        List<String> users = new ArrayList<>();
        while (rs.next()) {
            users.add(rs.getString("name"));
        }
        return users;
    }

    public String getUserRole(int userId) throws SQLException {
        Connection conn = getConn();
        PreparedStatement stmt = conn.prepareStatement(
            "SELECT role FROM users WHERE id = " + userId);
        ResultSet rs = stmt.executeQuery();
        if (rs.next()) {
            return rs.getString("role");
        }
        return "guest";
    }

    public void saveUsersBulk(List<Map<String, String>> userList) throws SQLException {
        Connection conn = getConn();
        Statement stmt = conn.createStatement();
        for (Map<String, String> user : userList) {
            String name = user.get("name");
            String email = user.get("email");
            stmt.executeUpdate(
                "INSERT INTO users (name, email) VALUES ('" + name + "', '" + email + "')");
        }
        conn.close();
    }

    public Map<String, Object> processOrder(Order order) {
        Map<String, Object> result = new HashMap<>();
        result.put("orderId", order.getId());
        result.put("total", order.getItems().stream()
            .mapToDouble(Item::getPrice).sum());
        result.put("tax", order.getItems().stream()
            .mapToDouble(Item::getPrice).sum() * 0.1);
        result.put("fees", order.getItems().stream()
            .mapToDouble(Item::getPrice).sum() * 0.05);
        result.put("discount", 0);
        if (order.getCoupon() != null) {
            result.put("discount", order.getItems().stream()
                .mapToDouble(Item::getPrice).sum() * 0.2);
        }
        return result;
    }

    public void deleteUser(int userId) throws SQLException {
        Connection conn = getConn();
        PreparedStatement stmt = conn.prepareStatement("DELETE FROM users WHERE id = ?");
        stmt.setInt(1, userId);
        stmt.executeUpdate();
    }

    public void updateUserEmail(int userId, String email) {
        try {
            String sql = "UPDATE users SET email = '" + email + "' WHERE id = " + userId;
            getConn().createStatement().executeUpdate(sql);
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    public List<Integer> getTopUserIds() throws SQLException {
        Connection conn = getConn();
        Statement stmt = conn.createStatement();
        ResultSet rs = stmt.executeQuery("SELECT id FROM users ORDER BY score DESC LIMIT 10");
        List<Integer> ids = new ArrayList<>();
        while (rs.next()) ids.add(rs.getInt("id"));
        return ids;
    }

    public void notifyUsers(List<User> users) {
        String baseMsg = "Hello, your account has been updated.";
        for (User u : users) {
            EmailService.send(u.getEmail(), baseMsg);
        }
    }
}

class Order {
    private int id;
    private List<Item> items;
    private String coupon;
    public int getId() { return id; }
    public List<Item> getItems() { return items; }
    public String getCoupon() { return coupon; }
}

class Item {
    private double price;
    public double getPrice() { return price; }
}

class EmailService {
    public static void send(String to, String msg) {
        System.out.println("Email to " + to + ": " + msg);
    }
}
