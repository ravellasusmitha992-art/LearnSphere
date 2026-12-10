# LearnSphere â€” Learning Management System

Advanced Java Full Stack portfolio project with a React dashboard, Spring Boot REST API, JWT authentication, role-based access, and MySQL.

## Modules
- Authentication: register, login, BCrypt password hashing, JWT bearer tokens
- Roles: STUDENT, INSTRUCTOR, ADMIN
- Dashboard with role-specific summary cards
- Course catalogue with search and category filtering
- Course creation, editing, publishing and deletion for instructors/admins
- Student course enrollment with duplicate-enrollment protection
- Student learning area with course lessons and completion tracking
- Instructor course management and enrolled-student overview
- Admin user directory and role management
- Responsive left-sidebar dashboard layout
- No animations, transitions, or moving visual effects

## Requirements
- Java 17+
- Maven 3.9+
- Node.js 20+
- MySQL 8+

## Database setup
Create a database and user in MySQL:

```sql
CREATE DATABASE learnsphere CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'learn_user'@'localhost' IDENTIFIED BY 'learn_pass';
GRANT ALL PRIVILEGES ON learnsphere.* TO 'learn_user'@'localhost';
FLUSH PRIVILEGES;
```

If needed, update `backend/src/main/resources/application.yml`. Hibernate creates tables at startup.

## Run the backend
```bash
cd backend
mvn spring-boot:run
```
API: `http://localhost:8080/api`

## Run the frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

## First admin account
Register an account through the UI. Then promote it using MySQL:

```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'you@example.com';
```
Log out and log in again so the JWT contains the updated role.

## Sample instructor
Register a second account, then promote it to instructor:
```sql
UPDATE users SET role = 'INSTRUCTOR' WHERE email = 'instructor@example.com';
```

## API
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/dashboard` | Authenticated |
| GET | `/api/courses` | Authenticated |
| GET | `/api/courses/{id}` | Authenticated |
| POST/PUT/DELETE | `/api/courses[/{id}]` | Instructor/Admin |
| POST | `/api/courses/{id}/enroll` | Student |
| GET | `/api/enrollments/me` | Student |
| GET | `/api/courses/{id}/students` | Course owner/Admin |
| GET | `/api/users` | Admin |
| PATCH | `/api/users/{id}/role` | Admin |
| GET | `/api/lessons/course/{courseId}` | Enrolled student/course owner/admin |
| POST | `/api/lessons/{lessonId}/complete` | Enrolled student |

## Security and production notes
The JWT secret in the YAML is for local development only. Override it using `JWT_SECRET` with a long random Base64 key in deployed environments. For production, add Flyway migrations, refresh-token rotation, email verification, rate limiting, audit logs, HTTPS, file storage for course media, and secrets management.

## Project Overview
LearnSphere helps students access courses, track lesson completion, and monitor their learning progress. Instructors can manage course content, while administrators can manage users and platform access.
