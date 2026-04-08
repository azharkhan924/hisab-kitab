package com.hisabkitab.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/**
 * Utility class that provides a JDBC connection to the MySQL database.
 * Uses the mysql-connector-java driver.
 *
 * ⚠️  Update URL, USER, and PASSWORD below to match your local MySQL setup.
 */
public class DBConnection {

    // ── Database credentials ──────────────────────────────────
    private static final String URL  = "jdbc:mysql://localhost:3306/hisabkitab?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
    private static final String USER = "root";
    private static final String PASS = "@root1234";  // Change this to your MySQL password

    // Load the JDBC driver once when this class is first accessed
    static {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            throw new RuntimeException("MySQL JDBC Driver not found. Include it in your classpath.", e);
        }
    }

    /**
     * Returns a fresh connection to the hisabkitab database.
     * Callers are responsible for closing the connection.
     */
    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(URL, USER, PASS);
    }
}
