# 🏥 Hospital Management System

> Java Spring Boot + React + MySQL | Fresher MNC-Ready Project

---

## 🧠 One-Line Project Intro (Say This in Interview)
> "This is a Hospital Management System where patients can book appointments,
> doctors can manage their schedule, and admin controls overall operations —
> built using Spring Boot REST APIs, JWT authentication, and React frontend."

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Java 17, Spring Boot 3.2          |
| Security   | Spring Security + JWT             |
| Database   | MySQL 8                           |
| ORM        | Spring Data JPA (Hibernate)       |
| Frontend   | React 18, React Router, Axios     |
| Styling    | Plain CSS (no framework)          |

---

## 🏗️ Architecture (Say This in Interview)
> "We followed a 3-tier architecture:
> Controller handles the request → Service contains business logic →
> Repository talks to the database."

```
React (Frontend)
      ↓  HTTP/REST
Spring Boot Controller
      ↓
Service Layer (Business Logic)
      ↓
Repository Layer (JPA)
      ↓
MySQL Database
```

---

## 📁 Project Structure

```
hospital-management/
├── backend/
│   └── src/main/java/com/hospital/management/
│       ├── controller/         ← REST API endpoints
│       ├── service/            ← Business logic
│       ├── repository/         ← Database queries
│       ├── entity/             ← Database table models
│       ├── dto/                ← Request/Response objects
│       ├── security/           ← JWT filter & util
│       ├── config/             ← Security config
│       └── exception/          ← Error handling
├── frontend/
│   └── src/
│       ├── pages/              ← Login, Register, Dashboard, etc.
│       ├── components/         ← Navbar, DoctorCard
│       ├── api/                ← All Axios API calls
│       └── styles/             ← CSS styles
└── docs/
    ├── database_setup.sql      ← DB + sample data
    └── postman_collection.json ← API testing
```

---

## 🚀 How to Run

### Step 1: Database Setup
```sql
-- Open MySQL and run:
CREATE DATABASE hospital_db;
-- Then run: docs/database_setup.sql
```

### Step 2: Backend
```bash
cd backend

# Update src/main/resources/application.properties:
# spring.datasource.password=your_mysql_password

mvn spring-boot:run
# Runs on http://localhost:8080
```

### Step 3: Frontend
```bash
cd frontend
npm install
npm start
# Opens at http://localhost:3000
```

### Step 4: Login
| Role    | Email                    | Password   |
|---------|--------------------------|------------|
| Admin   | admin@hospital.com       | admin123   |
| Doctor  | doctor@hospital.com      | doctor123  |
| Patient | patient@hospital.com     | patient123 |

---

## 🔐 JWT Authentication Flow

```
1. User submits email + password
2. Backend verifies credentials
3. Backend creates JWT token (contains email + role)
4. Frontend stores token in localStorage
5. Every future request sends token in header:
   Authorization: Bearer <token>
6. JwtFilter validates token on every request
7. If invalid → 401 Unauthorized
```

---

## 📋 API Endpoints

### Auth (Public - No Token Needed)
| Method | URL                  | Description      |
|--------|----------------------|------------------|
| POST   | /api/auth/register   | Register user    |
| POST   | /api/auth/login      | Login + get token|

### Doctors (Token Required)
| Method | URL                             | Description            |
|--------|---------------------------------|------------------------|
| GET    | /api/doctors                    | Get all doctors        |
| GET    | /api/doctors/{id}               | Get doctor by ID       |
| GET    | /api/doctors/specialization/{s} | Filter by specialization|
| POST   | /api/doctors                    | Add doctor (Admin)     |
| PUT    | /api/doctors/{id}               | Update doctor          |
| DELETE | /api/doctors/{id}               | Delete doctor (Admin)  |

### Patients (Token Required)
| Method | URL                   | Description        |
|--------|-----------------------|--------------------|
| GET    | /api/patients         | Get all patients   |
| GET    | /api/patients/{id}    | Get patient by ID  |
| POST   | /api/patients         | Add patient        |
| PUT    | /api/patients/{id}    | Update patient     |
| DELETE | /api/patients/{id}    | Delete patient     |

### Appointments (Token Required)
| Method | URL                                  | Description           |
|--------|--------------------------------------|-----------------------|
| POST   | /api/appointments/book               | Book appointment      |
| GET    | /api/appointments                    | All appointments      |
| GET    | /api/appointments/patient/{id}       | By patient            |
| GET    | /api/appointments/doctor/{id}        | By doctor             |
| PUT    | /api/appointments/{id}/status?status=| Update status         |
| PUT    | /api/appointments/{id}/cancel        | Cancel appointment    |

---

## 🎭 Role-Based Access

| Feature               | Admin | Doctor | Patient |
|-----------------------|-------|--------|---------|
| View Doctors          | ✅    | ✅     | ✅      |
| Add/Delete Doctor     | ✅    | ❌     | ❌      |
| View Patients         | ✅    | ✅     | ❌      |
| Add/Edit Patient      | ✅    | ❌     | ❌      |
| Book Appointment      | ✅    | ✅     | ✅      |
| View All Appointments | ✅    | ✅     | ❌      |
| Update Status         | ✅    | ✅     | ❌      |
| Cancel Appointment    | ✅    | ✅     | ✅      |

---

## 🎤 Interview Q&A

**Q: Why did you use JWT instead of sessions?**
> "JWT is stateless — the server doesn't need to store session data.
> Each token carries the user's email and role, so any request can be
> verified without hitting the database. This is better for REST APIs."

**Q: How does password security work?**
> "We use BCryptPasswordEncoder from Spring Security. It hashes
> passwords with a salt before saving. Even if the database is
> leaked, plain passwords cannot be recovered."

**Q: What is the purpose of the JwtFilter?**
> "JwtFilter extends OncePerRequestFilter and runs on every HTTP
> request. It reads the Authorization header, validates the token,
> and sets the authentication in Spring's SecurityContext."

**Q: What is @RestControllerAdvice?**
> "It's a global exception handler. Instead of handling errors in
> every controller separately, one class catches all RuntimeExceptions
> and returns a clean JSON error message."

**Q: What is the difference between @Entity and @Table?**
> "@Entity tells Spring/Hibernate this is a database table class.
> @Table lets us customize the table name in MySQL."

**Q: Why did you use DTO classes?**
> "DTOs (Data Transfer Objects) are used to receive data from the
> frontend cleanly. For example, LoginRequest only has email and
> password — we don't expose the full User entity to outside."

**Q: How does role-based access work?**
> "When user logs in, their role is stored in the JWT token.
> JwtFilter reads the role and sets it as a GrantedAuthority.
> SecurityConfig then checks the role for specific routes using
> hasRole('ADMIN') etc."

**Q: What does @CrossOrigin do?**
> "It allows the React frontend running on localhost:3000 to call
> our Spring Boot API on localhost:8080. Without it, the browser
> blocks the request due to CORS policy."

**Q: What is JPA and why use it?**
> "JPA (Java Persistence API) is an ORM — it maps Java classes to
> database tables automatically. We don't write SQL manually.
> Methods like findAll(), save(), deleteById() are provided for free
> by JpaRepository."

**Q: Explain a challenge you faced.**
> "One challenge was handling CORS — the React frontend couldn't
> call the backend due to browser security restrictions. I fixed this
> by adding CorsConfigurationSource in SecurityConfig and
> @CrossOrigin on controllers."

---

## 🗄️ Database Design

```
users           patients         doctors          appointments
------          --------         -------          ------------
id (PK)         id (PK)          id (PK)          id (PK)
name            name             name             patient_id (FK)
email (unique)  age              specialization   doctor_id (FK)
password        gender           availableDays    appointmentDate
role            contact          availableTime    status
                bloodGroup       contact          symptoms
                address          experience
```

---

## ✅ Features Checklist

- [x] User Registration with role selection
- [x] JWT Login & Logout
- [x] Protected routes (React + Spring)
- [x] Role-based UI (Admin/Doctor/Patient)
- [x] Add, View, Delete Doctors
- [x] Add, View, Edit, Delete Patients
- [x] Book Appointments with doctor + date
- [x] Update appointment status (BOOKED/COMPLETED/CANCELLED)
- [x] Status badges with color coding
- [x] Dashboard with live stats
- [x] Global exception handling
- [x] CSS hover animations
- [x] Responsive table layout
- [x] Auto redirect to login if token missing

---

*Built with Java + Spring Boot + React + MySQL*
