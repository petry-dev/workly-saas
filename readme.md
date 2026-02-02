# Workly SaaS

Workly is a comprehensive, multi-tenant project management platform designed to streamline workflow visualization through a Kanban interface. Built with a modern Microservices Architecture, it provides a secure and scalable environment for organizations to manage tasks, boards, and team productivity.

This project serves as a high-level portfolio piece, demonstrating expertise in full-stack development using the latest technologies (.NET 10 and React 19), cloud-native principles, and complex architectural patterns like database isolation via multi-tenancy.

---

## Application Gallery

### 1. Secure Authentication
The entry point of the application, featuring JWT-based secure login and tenant identification.
![Login Screen](./assets/login-screen.png)

### 2. Dashboard Home
The central hub where users manage their projects. This view filters boards specific to the logged-in user's tenant.
![Dashboard Home](./assets/dashboard-home.png)

### 3. Board Details (Kanban)
The core workspace featuring a native Drag and Drop interface for moving tasks between status columns (To Do, Doing, Done).
![Board Details](./assets/board-details.png)

### 4. Task Creation
The modal interface for adding new cards to the board, demonstrating form handling and API integration.
![Task Creation](./assets/task-creation.png)

### 5. Infrastructure Status (Docker)
The complete containerized environment running the Auth API, Tasks API, Database, and Frontend simultaneously.
![Docker Containers](./assets/docker-status.png)

---

## Architecture and Microservices

Workly allows for independent scaling and maintenance by decoupling the system into distinct microservices.

### 1. Auth Service (Identity & Access Management)
* **Responsibility:** Handles user registration, authentication, and tenant management.
* **Security:** Generates signed JWTs (JSON Web Tokens) containing critical claims such as `Email`, `Role`, and `TenantId`.
* **Database:** Manages the `Users` and `Tenants` tables securely.

### 2. Task Service (Core Business Logic)
* **Responsibility:** Manages Boards, Tasks, and Kanban logic.
* **Isolation:** This service has no direct access to user passwords. It relies entirely on the JWT provided by the frontend to identify the current user and their context.
* **Operations:** Handles CRUD operations for boards and tasks, ensuring that all data is filtered by the Tenant ID extracted from the token.

---

## Multi-Tenancy Strategy

A core feature of Workly is its robust Multi-tenancy implementation, designed to serve multiple organizations (tenants) within a single instance while keeping their data strictly isolated.

* **Strategy Used:** Row-Level Security (Discriminator Column).
* **Implementation:** Every table in the database that stores business data includes a `TenantId` column.
* **Data Isolation:**
    * When a request hits the API, a global filter (Interceptors/Middleware) automatically extracts the `TenantId` from the authenticated user's JWT.
    * This ID is injected into the Entity Framework Core query pipeline.
    * **Result:** A user from "Company A" can physically never query, update, or delete data belonging to "Company B". This ensures strict data privacy and security in a shared SaaS environment.

---

## Technology Stack

The project utilizes a cutting-edge stack focused on performance, type safety, and developer experience.

### Backend
* **Framework:** ASP.NET Core (.NET 10 Preview)
* **Database:** Microsoft SQL Server (Linux Container)
* **ORM:** Entity Framework Core
* **Authentication:** JWT Bearer Token

### Frontend
* **Framework:** React 19
* **Build Tool:** Vite
* **Styling:** TailwindCSS v4 (PostCSS)
* **Language:** TypeScript (Strict Mode)
* **State Management:** React Context API
* **Interactivity:** HTML5 Native Drag & Drop API
* **Internationalization:** Multi-language support (English, Portuguese, Spanish)

### Infrastructure & DevOps
* **Containerization:** Docker
* **Orchestration:** Docker Compose
* **Networking:** Internal Docker network for service-to-service communication

---

## Getting Started

The entire application ecosystem, including the Frontend, Backend APIs, and Database, is containerized. You can spin up the full environment with a single command.

### Prerequisites
* Docker Desktop installed and running.

### Installation

1.  Clone the repository and navigate to the root directory.

2.  Build and start the services using Docker Compose:

    ```bash
    docker compose up -d --build
    ```

    This command will start:
    * **sql-server:** Database instance.
    * **auth-api:** Running on port 5001.
    * **tasks-api:** Running on port 5002.
    * **frontend:** Running on port 5173.

3.  Access the application services:
    * **Frontend Interface:** http://localhost:5173
    * **Auth Documentation:** http://localhost:5001/swagger
    * **Tasks Documentation:** http://localhost:5002/swagger

---

## Usage Guide and Testing Steps

Since the system is designed to be multi-tenant, there is no default user. You must register your own tenant to begin.

### Step 1: User Registration (Tenant Creation)
1.  Open your browser and navigate to **http://localhost:5173**.
2.  On the Login screen, locate and click the **"Create Account"** or **"Register"** link.
3.  Fill in the registration form with your details:
    * **Email:** Enter a valid email address (this will be your username).
    * **Password:** Enter a secure password.
4.  Submit the form. The backend will automatically create a new Tenant ID for you and associate your user with it.

### Step 2: Authentication
1.  After registration, you will be redirected to the Login screen.
2.  Enter the email and password you just registered.
3.  Click **"Sign In"**.
4.  Upon success, the system issues a JWT containing your specific Tenant ID and redirects you to the Dashboard.

### Step 3: Managing Boards
1.  On the Dashboard, click the **"New Board"** button.
2.  Enter a name for your project (e.g., "Software Launch") and save.
3.  The new board will appear in your list. Note that this board is only visible to users within your tenant.

### Step 4: Kanban Operations
1.  Click on the board card to enter the Kanban view.
2.  Click **"Add Card"** in the "To Do" column.
3.  Type a task title and press Enter.
4.  **Test the Drag and Drop:** Click and hold the card, drag it to the "Doing" column, and release. The status updates instantly in the database.

---

## License

This project is developed for educational and portfolio purposes.