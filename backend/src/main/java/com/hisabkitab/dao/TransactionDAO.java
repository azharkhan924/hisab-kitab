package com.hisabkitab.dao;

import com.hisabkitab.model.Transaction;
import com.hisabkitab.util.DBConnection;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

/**
 * Data Access Object for CRUD operations on the "transactions" table.
 * Each method is scoped to a specific user_id for security.
 */
public class TransactionDAO {

    // ── Retrieve all transactions for a user ──────────────────────────────
    public List<Transaction> getAllTransactions(int userId) throws SQLException {
        List<Transaction> list = new ArrayList<>();
        String sql = "SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, userId);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    list.add(mapRow(rs));
                }
            }
        }
        return list;
    }

    // ── Retrieve a single transaction by ID and User ────────────────────
    public Transaction getById(int id, int userId) throws SQLException {
        String sql = "SELECT * FROM transactions WHERE id = ? AND user_id = ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, id);
            ps.setInt(2, userId);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    return mapRow(rs);
                }
            }
        }
        return null;
    }

    // ── Add a new transaction linked to User ──────────────────────────────────
    public boolean addTransaction(Transaction t, int userId) throws SQLException {
        String sql = "INSERT INTO transactions (user_id, amount, type, description, category, date) VALUES (?, ?, ?, ?, ?, ?)";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, userId);
            ps.setDouble(2, t.getAmount());
            ps.setString(3, t.getType());
            ps.setString(4, t.getDescription());
            ps.setString(5, t.getCategory());
            ps.setString(6, t.getDate());

            return ps.executeUpdate() > 0;
        }
    }

    // ── Update an existing transaction linked to User ─────────────────────────
    public boolean updateTransaction(Transaction t, int userId) throws SQLException {
        String sql = "UPDATE transactions SET amount = ?, type = ?, description = ?, category = ?, date = ? WHERE id = ? AND user_id = ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setDouble(1, t.getAmount());
            ps.setString(2, t.getType());
            ps.setString(3, t.getDescription());
            ps.setString(4, t.getCategory());
            ps.setString(5, t.getDate());
            ps.setInt(6, t.getId());
            ps.setInt(7, userId);

            return ps.executeUpdate() > 0;
        }
    }

    // ── Delete a transaction by ID and User ─────────────────────────────
    public boolean deleteTransaction(int id, int userId) throws SQLException {
        String sql = "DELETE FROM transactions WHERE id = ? AND user_id = ?";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, id);
            ps.setInt(2, userId);
            return ps.executeUpdate() > 0;
        }
    }

    // ── Filter by type (income / expense) for a User ──────────────────────
    public List<Transaction> filterByType(String type, int userId) throws SQLException {
        List<Transaction> list = new ArrayList<>();
        String sql = "SELECT * FROM transactions WHERE type = ? AND user_id = ? ORDER BY date DESC";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setString(1, type);
            ps.setInt(2, userId);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    list.add(mapRow(rs));
                }
            }
        }
        return list;
    }

    // ── Filter by date range for a User ───────────────────────────────────
    public List<Transaction> filterByDateRange(String startDate, String endDate, int userId) throws SQLException {
        List<Transaction> list = new ArrayList<>();
        String sql = "SELECT * FROM transactions WHERE user_id = ? AND date BETWEEN ? AND ? ORDER BY date DESC";

        try (Connection conn = DBConnection.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql)) {

            ps.setInt(1, userId);
            ps.setString(2, startDate);
            ps.setString(3, endDate);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    list.add(mapRow(rs));
                }
            }
        }
        return list;
    }

    // ── Helper: map a ResultSet row to a Transaction object ────
    private Transaction mapRow(ResultSet rs) throws SQLException {
        return new Transaction(
                rs.getInt("id"),
                rs.getDouble("amount"),
                rs.getString("type"),
                rs.getString("description"),
                rs.getString("category"),
                rs.getString("date")
        );
    }
}
