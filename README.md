# Intelligent Internship & Recruitment Portal

A full-stack web application built with a React frontend and a Spring Boot backend, designed for Students, Recruiters, and Admins to manage internship applications.

## Prerequisites
- Java 17+ installed
- Node.js & npm installed
- MySQL Server running

## Setup Instructions

### 1. Database Setup
1. Create a MySQL database named `internship_portal`
2. Update the credentials in `backend/src/main/resources/application.properties` if your MySQL username/password is not `root`/`root`.

### 2. Backend (Spring Boot)
1. Open a terminal.
2. Navigate to the `backend` directory: `cd backend`
3. Run the application using Maven:
   - On Windows: `./mvnw spring-boot:run` (Or if using system maven: `mvn spring-boot:run`)
   - Or open the project in IntelliJ IDEA/Eclipse and run `BackendApplication.java`.
   
The backend will run on **http://localhost:8080**.

### 3. Frontend (React + Vite)
1. Open another terminal.
2. Navigate to the `frontend` directory: `cd frontend`
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`

The frontend will start on **http://localhost:5173**.

## Usage Flow
1. Open the frontend URL in your browser.
2. Register a new user as a **RECRUITER**.
3. Log in and post an internship.
4. Log out and register a new user as a **STUDENT**.
5. Log in, upload a resume, and browse/apply to internships.
6. Log out and log back in as the **RECRUITER** to review applicants and accept/reject them.

## Tech Stack
- Frontend: React (Vite), React Router DOM, Axios, Vanilla CSS (Flexbox/Grid logic imitating Tailwind)
- Backend: Java 17, Spring Boot 3, Spring Data JPA, Lombok
- Database: MySQL
