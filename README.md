# Advance Web Tech — NestJS APIs & React Lab Portfolio

A structured collection of **NestJS 11** backend REST APIs and **React + Vite** frontend tasks developed during Advanced Web Technologies coursework, combining modular backend architecture with AI-assisted iteration and API endpoint verification.

---

## Repository Index

### Backend Services (NestJS + TypeScript)

| Project | Key Capabilities & Endpoints |
| :--- | :--- |
| **[ProductInventoryAPI](./ProductInventoryAPI)** | Full CRUD inventory service (`/products`), keyword search (`/products/search?keyword=`), category filtering (`/products/category/:cat`), active-state toggle (`PATCH /products/:id/toggle`), `ParseIntPipe`, and `Create` / `Update` / `PartialUpdate` DTOs. |
| **[course-management-api](./course-management-api)** | Course CRUD service (`/course`) plus validated file upload endpoint (`POST /course/:id/upload`) via Multer (`jpg`, `jpeg`, `png`, `pdf` filter, 2MB file size cap). |
| **[university-system-api](./university-system-api)** | Multi-module NestJS architecture (`CourseModule`, `EnrollmentModule`, `NotificationModule`) demonstrating cross-module dependency injection and enrollment notification checks (`POST /notification/check`). |

### Frontend Progression (React + Vite)

| Lab | Focus Areas |
| :--- | :--- |
| **[Final Lab Tasks / Lab 1](./Final%20Lab%20Tasks/Lab%201)** | Component decomposition (`DashboardHeader`, `StudentCard`, `CourseTag`, `StatBadge`). |
| **[Final Lab Tasks / Lab 2](./Final%20Lab%20Tasks/Lab%202)** | Interactive state filtering & sorting (`SearchBar`, `SortControls`). |
| **[Final Lab Tasks / Lab 3](./Final%20Lab%20Tasks/Lab%203)** | Global state management (`StudentContext`, `ThemeContext`) and form creation (`AddStudentForm`). |

---

## Running Any Subproject

Each directory is an independent Node.js project:

```bash
cd ProductInventoryAPI   # or course-management-api / university-system-api / "Final Lab Tasks/Lab 3"
npm install
npm run start:dev        # NestJS APIs
# or
npm run dev              # React + Vite labs
```
