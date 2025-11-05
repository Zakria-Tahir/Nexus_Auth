# **Nexus Auth**

A modern, full-stack web application demonstrating a complete user authentication and CRUD system with role-based access control. The app is built with a Next.js frontend and a Node.js/Express backend, using a PostgreSQL database for persistent storage.

## **✨ Key Features**

* **User Authentication:** Full-featured authentication system supporting email/password login and registration.  
* **Role-Based Access Control (RBAC):** Implements site-wide user roles (Admin, Moderator, User) to manage access to different parts of the application.  
* **Secure Sessions:** Manages user sessions using JWTs and refresh tokens.  
* **User Profiles:** Allows authenticated users to view and update their profile information.  
* **Admin Dashboard:** Provides an admin-specific view for managing users, including updating their roles.  
* **Centralized Middleware:** Uses custom Express middleware for request logging, error handling, and input validation.

## **🛠️ Technology Stack**

### **Frontend (Client)**

* **Next.js:** The React framework for the client-side application.  
* **React:** For building the user interface.  
* **TypeScript:** For type-safe code.  
* **TailwindCSS:** A utility-first CSS framework for rapid UI development.  
* **Framer Motion:** For fluid animations and transitions.  
* **Lucide React:** A library of open-source icons used throughout the UI.

### **Backend (Server)**

* **Node.js & Express:** The runtime and web framework for the API server.  
* **PostgreSQL:** The relational database used to store all application data.  
* **JWT & Bcryptjs:** For handling secure token-based authentication and password hashing.  
* **Nodemon:** For automatic server restarts during development.  
* **PG:** The PostgreSQL client for Node.js.

## **📂 Project Structure**

The project follows a standard monorepo structure, separating the client and server code into their own directories for a clean, maintainable setup.

/  
├── client/  
│   ├── src/  
│   │   ├── app/ (Next.js App Router)  
│   │   ├── components/  
│   │   ├── context/  
│   │   └── lib/  
└── server/  
    ├── src/  
    │   ├── controllers/  
    │   ├── middlewares/  
    │   ├── models/  
    │   ├── routes/  
    │   └── utils/  
    └── package.json

## **🗄️ Database Schema**

The PostgreSQL database is structured to support the core features, including robust authentication and role management.

* **users:** Stores core user data, including email, password hash, and last login.  
* **user\_roles:** A join table that links users to their assigned roles (admin, moderator, user).  
* **roles:** Defines the available user roles in the system.  
* **auth\_identities:** Handles third-party authentication providers like Google and GitHub.  
* **refresh\_tokens:** Manages secure, long-lived refresh tokens for session management.  
* **password\_resets & email\_verifications:** Tables for managing password reset and email verification tokens.

## **🚀 Installation Instructions**

Follow these steps to get the project up and running on your local machine.

### **1\. Clone the repository**

git clone https://github.com/Mian-JunaidBabar/nexus-auth.git  
cd nexus-auth

### **2\. Set up the Backend (Server)**

Navigate to the server directory, install dependencies, and configure your environment variables.

cd server  
npm install

Create a .env file in the server directory and add the following:

PG\_HOST=localhost  
PG\_USER=postgres  
PG\_PASSWORD=1234  
PG\_DATABASE=CRUD\_DB  
PG\_PORT=5432  
PORT=5001

JWT\_SECRET=f812eab32447bd95d99e33ba8c8cee78007dd977b088d0e7d6d6cbfc1022a3feb26c09b0f15fb7ab262f6450274e931f9261dd5d0909e6aeeb25a8282a6d804e

Run the server:

npm run dev

### **3\. Set up the Frontend (Client)**

In a new terminal, navigate to the client directory, install dependencies, and create your environment file.

cd ../client  
npm install

Create a .env.local file in the client directory and add the API URL:

NEXT\_PUBLIC\_API\_URL=http://localhost:5001/api

Run the client:

npm run dev

### **4\. Open in Browser**

Your application should now be accessible at:

* **Frontend:** http://localhost:3000  
* **Backend:** http://localhost:5001/api

## **📄 License**

This project is licensed under the MIT License.

## Developer: Zakria Tahir
