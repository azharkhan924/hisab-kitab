package com.hisabkitab.servlet;

import com.hisabkitab.dao.UserDAO;
import com.hisabkitab.model.User;
import com.google.gson.Gson;

import javax.servlet.ServletException;
import javax.servlet.http.*;
import java.io.BufferedReader;
import java.io.IOException;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.Map;

public class AuthServlet extends HttpServlet {
    private final UserDAO userDAO = new UserDAO();
    private final Gson gson = new Gson();

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String pathInfo = req.getPathInfo();
        resp.setContentType("application/json");

        if ("/signup".equals(pathInfo)) {
            handleSignup(req, resp);
        } else if ("/login".equals(pathInfo)) {
            handleLogin(req, resp);
        } else if ("/logout".equals(pathInfo)) {
            handleLogout(req, resp);
        } else {
            resp.setStatus(HttpServletResponse.SC_NOT_FOUND);
        }
    }

    private void handleSignup(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        String body = readBody(req);
        User user = gson.fromJson(body, User.class);

        if (user == null || user.getEmail() == null || user.getPassword() == null) {
            sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Missing name, email, or password");
            return;
        }

        try {
            if (userDAO.findByEmail(user.getEmail()) != null) {
                sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Email already exists");
                return;
            }
            if (userDAO.save(user)) {
                resp.setStatus(HttpServletResponse.SC_CREATED);
                Map<String, String> msg = new HashMap<>();
                msg.put("message", "User registered successfully");
                resp.getWriter().write(gson.toJson(msg));
            } else {
                sendError(resp, HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "Failed to register user (Database issue)");
            }
        } catch (SQLException e) {
            sendError(resp, HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "Database Error: " + e.getMessage());
        }
    }

    private void handleLogin(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        String body = readBody(req);
        User credentials = gson.fromJson(body, User.class);

        if (credentials == null || credentials.getEmail() == null || credentials.getPassword() == null) {
            sendError(resp, HttpServletResponse.SC_BAD_REQUEST, "Missing email or password");
            return;
        }

        try {
            User user = userDAO.validate(credentials.getEmail(), credentials.getPassword());
            if (user != null) {
                HttpSession session = req.getSession(true);
                session.setAttribute("user", user);
                
                user.setPassword(null); // Safety: don't return password string
                resp.getWriter().write(gson.toJson(user));
            } else {
                sendError(resp, HttpServletResponse.SC_UNAUTHORIZED, "Invalid email or password");
            }
        } catch (SQLException e) {
            sendError(resp, HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "Database Error: " + e.getMessage());
        }
    }

    private void handleLogout(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        HttpSession session = req.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        resp.setStatus(HttpServletResponse.SC_OK);
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String pathInfo = req.getPathInfo();
        if ("/me".equals(pathInfo)) {
            handleGetMe(req, resp);
        } else {
            resp.setStatus(HttpServletResponse.SC_NOT_FOUND);
        }
    }

    private void handleGetMe(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        HttpSession session = req.getSession(false);
        resp.setContentType("application/json");
        if (session != null && session.getAttribute("user") != null) {
            User user = (User) session.getAttribute("user");
            user.setPassword(null);
            resp.getWriter().write(gson.toJson(user));
        } else {
            resp.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        }
    }

    private String readBody(HttpServletRequest req) throws IOException {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader reader = req.getReader()) {
            if (reader == null) return "";
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line);
            }
        }
        return sb.toString();
    }

    private void sendError(HttpServletResponse resp, int status, String message) throws IOException {
        resp.setStatus(status);
        Map<String, String> err = new HashMap<>();
        err.put("error", message);
        resp.getWriter().write(gson.toJson(err));
    }
}
