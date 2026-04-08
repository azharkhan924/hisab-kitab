# Hisab Kitab - Expense Tracker

A full-stack expense tracking application showing all your income and expenses in one place, allowing you to filter by type or dates.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Axios
- **Backend:** Java Servlets, JDBC, Maven
- **Database:** MySQL

## Prerequisites
- Java 17+ and Maven
- MySQL Server 8+
- Node.js 18+ and npm
- Apache Tomcat (or any Servlet 4.0+ container)

## Setup Instructions

### 1. Database
1. Connect to your MySQL server.
2. Run the `db/schema.sql` script to create the database and tables.
3. Update `backend/src/main/java/com/hisabkitab/util/DBConnection.java` with your MySQL `root` password if it is not `root`.

### 2. Backend
1. Open a terminal and run:
   ```bash
   cd backend
   mvn clean package
   ```
2. The above step creates `target/hisabkitab.war`.
3. Deploy this WAR file to your Tomcat container:
   - Copy `hisabkitab.war` into Tomcat's `webapps` folder.
   - Start Tomcat.
   - Verify the backend is running at: `http://localhost:8080/hisabkitab/api/transactions`

### 3. Frontend
1. Open a terminal and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Open your browser to the URL printed in your terminal (usually `http://localhost:5173/`).
3. You can now track your expenses!

## Advanced Setup (Typescript & Shadcn)
This project is natively scaffolded with JavaScript standard execution inside Vite. If you wish to utilize formal typings or run the Shadcn CLI cleanly going forward:
1. **To Setup TypeScript**: Install dependencies via `npm install -D typescript @types/react @types/react-dom` and run `npx tsc --init`. Rename `.jsx` files to `.tsx`.
2. **To Setup Shadcn CLI**: Execute `npx shadcn-ui@latest init` within the `frontend/` directory.

The newly introduced `AuroraBackground` component is already compatible natively with the existing stack leveraging `tailwind-merge` and `@tailwindcss/3`.
