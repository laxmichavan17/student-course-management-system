# Student & Course Management Dashboard

A full-stack, responsive web application for managing students and courses. This project demonstrates a modern **React** frontend integrated with a robust **ASP.NET Core** backend and **SQL Server** database.

## Features

-   **Dashboard Overview**: Real-time stats on total students and active courses.
-   **Course Management**: View courses via an interactive slider and detailed list.
-   **Student Management**: Add new students with validation (preventing duplicate emails) and view enrollment details.
-   **Responsive Design**: Fully mobile-responsive UI with a collapsible sidebar.
-   **Data Integrity**: Enforced unique constraints for course codes and student emails.

## Technologies Used

### Frontend
-   **React.js** (Vite)
-   **Bootstrap 5** & **React-Bootstrap** (UI Framework)
-   **React Icons**

### Backend
-   **ASP.NET Core Web API** (.NET 8)
-   **Entity Framework Core** (ORM)
-   **SQL Server** (Database)
-   **Swagger/OpenAPI** (API Documentation)

## Prerequisites

Before running the project, ensure you have the following installed:
-   [Node.js](https://nodejs.org/) (v16 or higher)
-   [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
-   [SQL Server](https://www.microsoft.com/en-us/sql-server/sql-server-downloads) (LocalDB or Express)

---

## ⚙️ Setup & Installation

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd <repo-name>
```

### 2. Backend Setup (API & Database)
1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  (Optional) Update the connection string in `appsettings.json` if you are not using SQL Server LocalDB.
3.  **Restore Dependencies & Database**:
    The project uses EF Core Migrations. The database will be created automatically on the first run, or you can explicitly update it:
    ```bash
    dotnet tool install --global dotnet-ef
    dotnet ef database update
    ```
4.  **Run the Server**:
    ```bash
    dotnet run
    ```
    The backend will start at `http://localhost:5131`.
    *Swagger Docs*: `http://localhost:5131/swagger`

### 3. Frontend Setup (UI)
1.  Open a new terminal and navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Run the Application**:
    ```bash
    npm run dev
    ```
    The frontend will typically start at `http://localhost:5173`. Check the terminal output for the exact URL.

---

## 🏃‍♂️ Running the Project
Always keep both terminals open when using the application:

| Terminal | Path | Command | URL |
| :--- | :--- | :--- | :--- |
| **Backend** | `/backend` | `dotnet run` | `http://localhost:5131` |
| **Frontend** | `/frontend` | `npm run dev` | `http://localhost:5173` |

## ❗ Troubleshooting

-   **Port Conflicts**: If port `5173` is busy, Vite will switch to `5174` or `5176`. The backend is configured to accept connections from ports `5173` through `5177`.
-   **Database Errors**: If you face issues with the database, try resetting it (Warning: Deletes all data):
    ```bash
    cd backend
    dotnet ef database drop --force
    dotnet ef database update
    ```
-   **CORS Errors**: Ensure the backend is running. If the frontend port changes drastically (e.g., to `5178`), update `Program.cs` in the backend to allow that origin.

---

## 📜 License
This project is open-source and ready for portfolio demonstration.
