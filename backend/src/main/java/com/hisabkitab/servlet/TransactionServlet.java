package com.hisabkitab.servlet;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.hisabkitab.dao.TransactionDAO;
import com.hisabkitab.model.Transaction;
import com.hisabkitab.model.User;

import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

/**
 * Main REST-style servlet for Transaction CRUD.
 * Scoped to the logged-in user session.
 */
public class TransactionServlet extends HttpServlet {

    private final TransactionDAO dao = new TransactionDAO();
    private final Gson gson = new Gson();

    // ── Helper: Get Authenticated User ──
    private User getAuthenticatedUser(HttpServletRequest req) {
        HttpSession session = req.getSession(false);
        if (session != null) {
            return (User) session.getAttribute("user");
        }
        return null;
    }

    // ───────────────────────────────────────────────── GET ──
    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        User user = getAuthenticatedUser(req);
        if (user == null) {
            resp.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            resp.getWriter().print(errorJson("Please login to access your transactions"));
            return;
        }

        resp.setContentType("application/json");
        resp.setCharacterEncoding("UTF-8");
        PrintWriter out = resp.getWriter();

        try {
            String pathInfo = req.getPathInfo();
            int userId = user.getId();

            // GET /api/transactions/{id}
            if (pathInfo != null && pathInfo.length() > 1) {
                int id = Integer.parseInt(pathInfo.substring(1));
                Transaction t = dao.getById(id, userId);
                if (t != null) {
                    out.print(gson.toJson(t));
                } else {
                    resp.setStatus(HttpServletResponse.SC_NOT_FOUND);
                    out.print(errorJson("Transaction not found or access denied"));
                }
                return;
            }

            // Filters
            String type = req.getParameter("type");
            String startDate = req.getParameter("startDate");
            String endDate = req.getParameter("endDate");

            List<Transaction> list;
            if (type != null && !type.isEmpty()) {
                list = dao.filterByType(type, userId);
            } else if (startDate != null && endDate != null) {
                list = dao.filterByDateRange(startDate, endDate, userId);
            } else {
                list = dao.getAllTransactions(userId);
            }

            out.print(gson.toJson(list));

        } catch (Exception e) {
            resp.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print(errorJson("Server error: " + e.getMessage()));
        }
    }

    // ──────────────────────────────────────────────── POST ──
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        User user = getAuthenticatedUser(req);
        if (user == null) {
            resp.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }

        resp.setContentType("application/json");
        PrintWriter out = resp.getWriter();

        try {
            Transaction t = gson.fromJson(readBody(req), Transaction.class);
            if (t.getAmount() <= 0 || t.getType() == null || t.getDate() == null) {
                resp.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                out.print(errorJson("Incomplete transaction data"));
                return;
            }

            if (dao.addTransaction(t, user.getId())) {
                resp.setStatus(HttpServletResponse.SC_CREATED);
                out.print(successJson("Transaction added successfully"));
            } else {
                resp.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
                out.print(errorJson("Failed to add transaction"));
            }
        } catch (Exception e) {
            resp.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print(errorJson("Server error: " + e.getMessage()));
        }
    }

    // ───────────────────────────────────────────────── PUT ──
    @Override
    protected void doPut(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        User user = getAuthenticatedUser(req);
        if (user == null) {
            resp.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }

        resp.setContentType("application/json");
        PrintWriter out = resp.getWriter();

        try {
            String pathInfo = req.getPathInfo();
            if (pathInfo == null || pathInfo.length() <= 1) {
                resp.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                return;
            }

            int id = Integer.parseInt(pathInfo.substring(1));
            Transaction t = gson.fromJson(readBody(req), Transaction.class);
            t.setId(id);

            if (dao.updateTransaction(t, user.getId())) {
                out.print(successJson("Transaction updated successfully"));
            } else {
                resp.setStatus(HttpServletResponse.SC_NOT_FOUND);
                out.print(errorJson("Transaction not found or access denied"));
            }
        } catch (Exception e) {
            resp.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print(errorJson("Server error: " + e.getMessage()));
        }
    }

    // ────────────────────────────────────────────── DELETE ──
    @Override
    protected void doDelete(HttpServletRequest req, HttpServletResponse resp)
            throws ServletException, IOException {

        User user = getAuthenticatedUser(req);
        if (user == null) {
            resp.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }

        resp.setContentType("application/json");
        PrintWriter out = resp.getWriter();

        try {
            String pathInfo = req.getPathInfo();
            if (pathInfo == null || pathInfo.length() <= 1) {
                resp.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                return;
            }

            int id = Integer.parseInt(pathInfo.substring(1));
            if (dao.deleteTransaction(id, user.getId())) {
                out.print(successJson("Transaction deleted successfully"));
            } else {
                resp.setStatus(HttpServletResponse.SC_NOT_FOUND);
                out.print(errorJson("Transaction not found or access denied"));
            }
        } catch (Exception e) {
            resp.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print(errorJson("Server error: " + e.getMessage()));
        }
    }

    private String readBody(HttpServletRequest req) throws IOException {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader reader = req.getReader()) {
            String line;
            while ((line = reader.readLine()) != null) sb.append(line);
        }
        return sb.toString();
    }

    private String errorJson(String message) {
        JsonObject obj = new JsonObject();
        obj.addProperty("error", message);
        return obj.toString();
    }

    private String successJson(String message) {
        JsonObject obj = new JsonObject();
        obj.addProperty("message", message);
        return obj.toString();
    }
}
