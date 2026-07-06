# Intelligent Internship Portal - Documentation

## 1. Project Overview

The Intelligent Internship Portal is a full-stack web application designed to connect three main users:

- Students: can register, upload resumes, browse internships, and apply
- Recruiters: can post internships, review applicants, and accept or reject applications
- Admins: can manage users, internships, and overall portal activities

The project is divided into two main parts:

- Frontend: built with React and Vite
- Backend: built with Spring Boot and Java
- Database: MySQL

This application is useful for universities, career offices, and companies that want a simple internship management platform.

---

## 2. Main Features

### Student Features
- Create an account as a student
- Log in securely
- Upload and manage a resume
- View available internships
- Apply to internships

### Recruiter Features
- Create an account as a recruiter
- Post internship opportunities
- View applicants for each internship
- Accept or reject applications

### Admin Features
- Manage users
- Manage internships
- Monitor portal operations

---

## 3. Technology Stack

### Frontend
- React
- Vite
- React Router DOM
- Axios
- CSS (custom styling)

### Backend
- Java 25
- Spring Boot 3.2.3
- Spring Web
- Spring Data JPA
- MySQL Connector
- Lombok

### Database
- MySQL

---

## 4. Project Structure

The project contains the following main folders:

- backend/: Spring Boot application source code
- frontend/: React frontend source code
- src/: optional root-level resources or shared project files
- add_unique_email.sql: SQL script for database-related setup

### Backend Structure

- backend/src/main/java/com/portal/backend/
  - controller/: API endpoints
  - service/: business logic
  - repository/: database access layer
  - entity/: database models/entities
  - dto/: data transfer objects
  - config/: configuration classes
  - exception/: exception handling

### Frontend Structure

- frontend/src/
  - components/: reusable UI components
  - pages/: page-level screens
  - context/: global state/context
  - api/: API communication layer
  - assets/: images and static resources

---

## 5. Prerequisites

Before running the project, ensure you have the following installed:

- Java 25 or a compatible JDK
- Apache Maven
- Node.js and npm
- MySQL Server
- A MySQL database named internship_portal

> The project has been configured to work with Java 25 and Spring Boot 3.2.3.

---

## 6. Database Setup

### Step 1: Create the Database
Open MySQL and run:

```sql
CREATE DATABASE internship_portal;
```

### Step 2: Configure Database Credentials
The backend configuration file is here:

- backend/src/main/resources/application.properties

The default values are:

- username: root
- password: Bunny@999
- database: internship_portal

If your local MySQL uses different credentials, update the file accordingly.

### Step 3: Verify Connection
You can verify the database is available using:

```bash
mysql -u root -p -h localhost
```

Then check that the internship_portal database exists.

---

## 7. Backend Setup and Run

### Navigate to the Backend Folder

```bash
cd backend
```

### Run the Backend

```bash
mvn spring-boot:run
```

### Backend URL
Once the backend starts successfully, open:

- http://localhost:8080

### Important Notes
- The backend uses Spring Boot embedded Tomcat
- It serves APIs for authentication, internships, resumes, and applications
- The application uses JPA to connect to MySQL automatically

---

## 8. Frontend Setup and Run

### Navigate to the Frontend Folder

```bash
cd frontend
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

### Frontend URL
Once the frontend starts, open:

- http://localhost:5173

---

## 9. How the App Works

### Registration and Login
A user can sign up as a student, recruiter, or admin. After registration, they can log in and access the dashboard assigned to their role.

### Internship Posting
Recruiters can create internship listings with details such as role, description, required skills, and location.

### Job Application Process
Students can view internship posts and apply to them by submitting their resume and relevant information.

### Application Review
Recruiters can review applicants and decide whether to accept or reject them.

---

## 10. Backend API Overview

The backend exposes REST APIs for the main entities.

### Authentication APIs
- Register user
- Login user

### User APIs
- Fetch user information
- Update user-related data

### Internship APIs
- Create internship
- View internships
- Update or delete internships

### Application APIs
- Submit application
- Retrieve applications
- Review application status

### Resume APIs
- Upload resume
- Retrieve resume files

These APIs are handled by controllers in the backend package and routed through Spring MVC.

---

## 11. Database Model Summary

The main database entities are:

- User: stores user information and role
- Role: defines user role such as student, recruiter, or admin
- Internship: represents internship opportunities posted by recruiters
- Application: stores student applications for internships
- Resume: stores resume file details of students

These entities are mapped using JPA annotations and stored in MySQL.

---

## 12. Configuration Files

### Backend Configuration
- backend/src/main/resources/application.properties

This file controls:
- database URL
- username/password
- JPA settings
- upload size limits
- server port

### Frontend Configuration
- frontend/vite.config.js
- frontend/src/api/axios.js

These files define frontend routing behavior, API base URL, and development server settings.

---

## 13. Running the Full Project

To use the whole application:

1. Start MySQL
2. Ensure the internship_portal database exists
3. Start the backend
4. Start the frontend
5. Open http://localhost:5173 in the browser

The frontend will communicate with the backend API running at http://localhost:8080.

---

## 14. Common Issues and Fixes

### Issue: Backend fails to connect to MySQL
Possible cause:
- MySQL is not running
- Credentials are wrong
- Database does not exist

Fix:
- Start MySQL
- Create the database
- Verify the credentials in application.properties

### Issue: Port 8080 already in use
Fix:
- Stop the previous Java process
- Or change the server.port value in application.properties

### Issue: Frontend cannot connect to the backend
Fix:
- Make sure the backend is running on port 8080
- Check that the API base URL is configured correctly

### Issue: Java version mismatch
Fix:
- Make sure Java 25 is installed and active
- Set JAVA_HOME to the correct JDK path

---

## 15. Useful Commands

### Backend
```bash
cd backend
mvn clean test
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
npm run build
```

---

## 16. Notes for Developers

If you want to extend the project:

- Add new features in the backend controllers and services
- Update the frontend pages and components
- Make sure APIs are correctly connected through the axios configuration
- Keep the database entities and DTOs in sync

A clean development approach is to:
1. Update the backend API first
2. Test it using the running application or Postman
3. Connect the frontend to the new API

---

## 17. Summary

The Intelligent Internship Portal is a modern full-stack web application that allows students, recruiters, and admins to manage internship-related workflows in one place. It is built with:

- React for the user interface
- Spring Boot for backend services
- MySQL for persistent storage

It is suitable for learning, demonstrations, internships, and small-scale deployment projects.
