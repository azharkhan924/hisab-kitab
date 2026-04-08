package com.hisabkitab.model;

/**
 * Transaction POJO — maps to the "transactions" table in MySQL.
 * Represents a single income or expense entry.
 */
public class Transaction {

    private int id;
    private int userId;
    private double amount;
    private String type;        // "income" or "expense"
    private String description;
    private String category;    // e.g., "Food", "Travel", etc.
    private String date;        // stored as yyyy-MM-dd string for simplicity

    // ── Constructors ──────────────────────────────────────────

    public Transaction() {}

    public Transaction(int id, double amount, String type, String description, String category, String date) {
        this.id = id;
        this.amount = amount;
        this.type = type;
        this.description = description;
        this.category = category;
        this.date = date;
    }

    // ── Getters & Setters ─────────────────────────────────────

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getUserId() { return userId; }
    public void setUserId(int userId) { this.userId = userId; }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    @Override
    public String toString() {
        return "Transaction{" +
                "id=" + id +
                ", amount=" + amount +
                ", type='" + type + '\'' +
                ", description='" + description + '\'' +
                ", category='" + category + '\'' +
                ", date='" + date + '\'' +
                '}';
    }
}
