
# Angular + Spring Boot + PostgreSQL User Management System

A full-stack User Management System developed as a practical tutorial project using Angular, Spring Boot, and PostgreSQL.

This project demonstrates how to connect an Angular frontend to a Spring Boot backend through REST APIs and perform database operations using PostgreSQL.

The main purpose of this project is to understand full-stack application development, including frontend development, backend API integration, database connectivity, form validation, error handling, and user interface improvements.

This README documents the actual implementation, code modifications, and testing performed throughout the tutorial.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technologies Used](#2-technologies-used)
3. [Project Architecture](#3-project-architecture)
4. [Project Structure](#4-project-structure)
5. [Frontend Implementation](#5-frontend-implementation)
6. [Backend Implementation](#6-backend-implementation)
7. [Database Integration](#7-database-integration)
8. [Frontend and Backend Integration](#8-frontend-and-backend-integration)
9. [User Interface Improvements](#9-user-interface-improvements)
10. [Testing and Verification](#10-testing-and-verification)
11. [Problems Encountered and Solutions](#11-problems-encountered-and-solutions)
12. [Learning Outcomes](#12-learning-outcomes)
13. [Future Improvements](#13-future-improvements)

---

## 1. Project Overview

The User Management System allows users to view registered user records and register new users through an Angular interface.

The application uses three main layers:

- **Frontend:** Angular handles the user interface and user interactions.
- **Backend:** Spring Boot handles REST API requests and application logic.
- **Database:** PostgreSQL stores registered user information.

The frontend communicates with the backend using HTTP requests. The backend processes these requests and interacts with PostgreSQL through Spring Data JPA.

### Main Features

- Display registered users.
- Retrieve user records from PostgreSQL.
- Register new users.
- Validate required form fields.
- Validate email format.
- Validate minimum password length.
- Prevent duplicate email registration.
- Hash passwords using BCrypt.
- Display backend error messages.
- Display registration success notifications.
- Refresh the user list.
- Retrieve, update, and delete users through REST API endpoints.
- Retrieve paginated user records.
- Search users by category.

---

## 2. Technologies Used

| Technology | Version / Purpose |
|---|---|
| Angular | 22.3.2 |
| TypeScript | Frontend programming |
| HTML5 | Web page structure |
| CSS3 | Interface styling |
| Spring Boot | 4.1.2 |
| Java | 25 |
| Spring Data JPA | Database operations |
| PostgreSQL | 18.6 |
| BCrypt | Password hashing |
| Lucide Angular | Icon library |
| Node.js | Angular development environment |
| npm | Package management |
| IntelliJ IDEA | Development environment |

---

## 3. Project Architecture

The application follows a three-layer architecture.

```text
+--------------------------------------+
|           Angular Frontend           |
|                                      |
|  User Management Dashboard           |
|  Add User Component                  |
|  User Service                        |
|  User Model                          |
+------------------+-------------------+
                   |
                   | HTTP Requests
                   | REST API
                   |
                   v
+--------------------------------------+
|           Spring Boot Backend        |
|                                      |
|  UserController                      |
|  UserRepository                      |
|  User Entity                         |
|  UserResponse DTO                    |
|  Application Logic                   |
+------------------+-------------------+
                   |
                   | Spring Data JPA
                   |
                   v
+--------------------------------------+
|           PostgreSQL Database        |
|                                      |
|             users table              |
|                                      |
|  Stores registered user information  |
+--------------------------------------+
```

### Application Workflow

1. The user interacts with the Angular application.
2. Angular calls methods from UserService.
3. UserService sends HTTP requests to the Spring Boot backend.
4. Spring Boot processes the incoming requests.
5. Spring Data JPA performs database operations.
6. PostgreSQL retrieves or stores the requested information.
7. Spring Boot returns the response to Angular.
8. Angular updates the interface using the returned data.

---

## 4. Project Structure

The project is separated into two applications.

### 4.1 Angular Frontend

```text
angular-springboot-tutorial/
│
├── src/
│   └── app/
│       │
│       ├── add-user/
│       │   ├── add-user.ts
│       │   ├── add-user.html
│       │   ├── add-user.css
│       │   └── add-user.spec.ts
│       │
│       ├── user-list/
│       │   ├── user-list.ts
│       │   ├── user-list.html
│       │   ├── user-list.css
│       │   └── user-list.spec.ts
│       │
│       ├── models/
│       │   └── user.ts
│       │
│       ├── app.config.ts
│       ├── app.ts
│       ├── app.html
│       └── user.service.ts
│
├── package.json
└── angular.json
```

### 4.2 Spring Boot Backend

The backend is maintained separately in IntelliJ IDEA.

Main backend classes and responsibilities:

```text
UserListDemo/
│
└── src/
    └── main/
        └── java/
            └── my/
                └── junhang/
                    └── userlistdemo/
                        │
                        ├── controller/
                        │   └── UserController.java
                        │
                        ├── repository/
                        │   └── UserRepository.java
                        │
                        ├── model/
                        │   └── User.java
                        │
                        └── dto/
                            └── UserResponse.java
```

*Note: This shows the main classes involved in our implementation, not necessarily every package or file in the backend project.*

---

## 5. Frontend Implementation

### 5.1 Configure Angular HTTP Client

**Modified file:**

`src/app/app.config.ts`

Configured Angular's HTTP client using `provideHttpClient()`.

This allows Angular services to send HTTP requests to the Spring Boot REST API.

The application uses Angular's standalone application configuration rather than importing the older `HttpClientModule` approach.

```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient()],
};
```

### 5.2 Create User Model

**Created file:**

`src/app/models/user.ts`

Created a TypeScript interface to define the structure of user records received from the backend.

```typescript
export interface User {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  affiliation: string;
  category: string;
  country: string;
}
```

The interface helps maintain consistent data structures when displaying user information.

### 5.3 Create User Service

**Created file:**

`src/app/user.service.ts`

Created UserService to manage HTTP communication between Angular and Spring Boot.

The backend API base URL is:

```typescript
private apiUrl = 'http://localhost:8080/users';
```

Implemented methods:

**GET all users**

```typescript
getUsers(): Observable<User[]> {
  return this.http.get<User[]>(this.apiUrl);
}
```

Retrieves all registered users from the backend.

**POST a new user**

```typescript
createUser(userData: CreateUserRequest): Observable<User> {
  return this.http.post<User>(this.apiUrl, userData);
}
```

Sends new user information to the backend for registration.

A `CreateUserRequest` interface was also introduced to define the registration data sent to the backend.

#### Complete Source Code

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './models/user';

export interface CreateUserRequest {
  email: string;
  password_hash: string;
  firstName: string;
  lastName?: string;
  affiliation?: string;
  country: string;
  category?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:8080/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  createUser(userData: CreateUserRequest): Observable<User> {
    return this.http.post<User>(this.apiUrl, userData);
  }
}
```

### 5.4 Implement User List Dashboard

The User List Dashboard displays registered users retrieved from the Spring Boot backend.

**Files involved:**

- `src/app/user-list/user-list.ts`
- `src/app/user-list/user-list.html`
- `src/app/user-list/user-list.css`

#### 5.4.1 TypeScript Component

**File:** `src/app/user-list/user-list.ts`

Complete source code:

```typescript
import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  signal,
  ElementRef,
  ViewChild,
} from '@angular/core';

import {
  LucideRefreshCw,
  LucidePlus,
  LucideUsers,
  LucideCircleCheck,
  LucideCircleAlert,
} from '@lucide/angular';

import { UserService } from '../user.service';
import { User } from '../models/user';
import { AddUser } from '../add-user/add-user';

@Component({
  imports: [
    AddUser,
    LucideRefreshCw,
    LucidePlus,
    LucideUsers,
    LucideCircleCheck,
    LucideCircleAlert,
  ],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList implements OnInit, AfterViewInit, OnDestroy {
  users = signal<User[]>([]);
  loading = signal<boolean>(false);
  errorMessage = signal<string>('');
  showAddUser = signal<boolean>(false);
  successMessage = signal<string>('');

  @ViewChild('pageTop') pageTop!: ElementRef;
  @ViewChild('addUserButton') addUserButton!: ElementRef;

  private observer?: IntersectionObserver;

  showFloatingButton = signal<boolean>(false);

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.refreshUsers();
  }

  refreshUsers(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);

        console.log('Users received:', data);
        console.log('Number of users:', data.length);
      },
      error: (error) => {
        console.error('Error fetching users:', error);
        this.errorMessage.set('Unable to load users. Please try again.');
        this.loading.set(false);
      },
    });
  }

  openAddUser(): void {
    this.showAddUser.set(true);
  }

  closeAddUser(): void {
    this.showAddUser.set(false);
    this.scrollToTop();
  }

  onUserAdded(): void {
    this.closeAddUser();
    this.successMessage.set('User registered successfully!');
    this.refreshUsers();
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(([entry]) => {
      this.showFloatingButton.set(!entry.isIntersecting);
    });

    this.observer.observe(this.addUserButton.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
```

#### 5.4.2 HTML Template

**File:** `src/app/user-list/user-list.html`

Complete source code:

```html

<div class="page-container" #pageTop>

  <!-- Page Header -->
  <header class="page-header">
    <div class="page-heading">
      <span class="page-eyebrow">ADMINISTRATION</span>
      <h1>User Management</h1>
      <p>Manage and monitor registered users in your system.</p>
    </div>

    <div class="header-actions">
      <button class="refresh-button" (click)="refreshUsers()">
        <svg lucideRefreshCw [size]="16" [strokeWidth]="2"></svg>
        Refresh
      </button>

      <button #addUserButton class="add-user-button" (click)="openAddUser()">
        <svg lucidePlus [size]="18" [strokeWidth]="2.5"></svg>
        Add New User
      </button>
    </div>
  </header>

  <!-- Success Notification -->
  @if (successMessage()) {
    <div class="success-message">
      <svg lucideCircleCheck [size]="19"></svg>
      <span>{{ successMessage() }}</span>
    </div>
  }

  <!-- Error Notification -->
  @if (errorMessage()) {
    <div class="error-message">
      <svg lucideCircleAlert [size]="19"></svg>
      <span>{{ errorMessage() }}</span>
    </div>
  }

  <!-- Statistics -->
  <section class="statistics-grid">
    <div class="summary-card">
      <div class="summary-icon">
        <svg lucideUsers [size]="26" [strokeWidth]="1.8"></svg>
      </div>

      <div class="summary-details">
        <p>Total Registered Users</p>
        <h2>{{ users().length }}</h2>
        <span>Users in database</span>
      </div>
    </div>
  </section>

  <!-- User Table -->
  <section class="table-card">

    <div class="table-header">
      <div>
        <h2>Registered Users</h2>
        <p>View all users registered in the system.</p>
      </div>

      <span class="record-count">
        {{ users().length }} records
      </span>
    </div>

    @if (loading()) {
      <div class="status-message">
        <span>Loading users...</span>
      </div>
    }

    <div class="table-wrapper">
      <table>
        <thead>
        <tr>
          <th>User ID</th>
          <th>Name</th>
          <th>Email Address</th>
          <th>Affiliation</th>
          <th>Category</th>
          <th>Country</th>
        </tr>
        </thead>

        <tbody>
          @for (user of users(); track user.userId) {
            <tr>
              <td>
                <span class="user-id">#{{ user.userId }}</span>
              </td>

              <td>
                <div class="user-name">
                  {{ user.firstName }} {{ user.lastName }}
                </div>
              </td>

              <td class="email-cell">{{ user.email }}</td>

              <td>{{ user.affiliation || '—' }}</td>

              <td>
                <span class="category-badge"
                      [class.student]="user.category === 'student'"
                      [class.academic]="user.category === 'academic'"
                      [class.staff]="user.category === 'staff'"
                      [class.other]="user.category === 'other'">
                  {{ user.category || 'Unassigned' }}
                </span>
              </td>

              <td>{{ user.country }}</td>
            </tr>
          } @empty {
            @if (!loading()) {
              <tr>
                <td colspan="6" class="empty-message">
                  <div class="empty-icon">
                    <svg lucideUsers [size]="32" [strokeWidth]="1.6"></svg>
                  </div>
                  <strong>No users found</strong>
                  <p>Registered users will appear here.</p>
                </td>
              </tr>
            }
          }
        </tbody>
      </table>
    </div>

    <div class="table-footer">
      Showing {{ users().length }} registered users
    </div>

  </section>

  <!-- Footer -->
  <footer>
    <span>Angular Frontend</span>
    <span class="footer-separator">·</span>
    <span>Spring Boot REST API</span>
    <span class="footer-separator">·</span>
    <span>PostgreSQL Database</span>
  </footer>

  <!-- Add User Modal -->
  @if (showAddUser()) {
    <app-add-user
      (close)="closeAddUser()"
      (userAdded)="onUserAdded()">
    </app-add-user>
  }

  <!-- Floating Add User Button -->
  @if (showFloatingButton() && !showAddUser()) {
    <button
      class="floating-add-button"
      (click)="openAddUser()"
      aria-label="Add new user"
      title="Add New User">
      <svg lucidePlus [size]="24" [strokeWidth]="2.5"></svg>
    </button>
  }
</div>

```

#### 5.4.3 CSS Styling

**File:** `src/app/user-list/user-list.css`

Complete source code:

```css

:host {
  display: block;
  min-height: 100vh;
  background: #f4f6fb;
  color: #1e293b;
  font-family: Arial, sans-serif;
}

.page-container {
  max-width: 1500px;
  margin: 0 auto;
  padding: 42px 40px;
}

/* Page Header */

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  margin-bottom: 30px;
}

.page-eyebrow {
  display: inline-block;
  color: #1d63b8;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  margin-bottom: 10px;
}

.page-heading h1 {
  margin: 0 0 9px;
  color: #0f2942;
  font-size: 30px;
  font-weight: 700;
}

.page-heading p {
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}

/* Header Buttons */

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.add-user-button,
.refresh-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.add-user-button {
  background: #1d63b8;
  color: white;
  border: 1px solid #1d63b8;
  box-shadow: 0 3px 8px rgba(29, 99, 184, 0.16);
}

.add-user-button:hover {
  background: #174f91;
  transform: translateY(-1px);
}

.add-user-button span {
  font-size: 19px;
  line-height: 14px;
}

.refresh-button {
  background: white;
  color: #334155;
  border: 1px solid #dbe2ea;
}

.refresh-button:hover {
  background: #f8fafc;
  border-color: #94a3b8;
}

.refresh-button span {
  font-size: 18px;
}

/* Statistics */

.statistics-grid {
  display: grid;
  grid-template-columns: minmax(240px, 350px);
  gap: 20px;
  margin-bottom: 25px;
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 18px;
  background: white;
  padding: 24px;
  border: 1px solid #e8edf3;
  border-radius: 12px;
  box-shadow: 0 3px 12px rgba(15, 41, 66, 0.04);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.summary-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(15, 41, 66, 0.07);
}

.summary-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 58px;
  height: 58px;
  flex-shrink: 0;
  background: #e8f1fd;
  border-radius: 12px;
  font-size: 27px;
}

.summary-details p {
  margin: 0 0 7px;
  color: #64748b;
  font-size: 13px;
  font-weight: 600;
}

.summary-details h2 {
  margin: 0 0 5px;
  color: #0f2942;
  font-size: 30px;
  font-weight: 700;
}

.summary-details span {
  color: #94a3b8;
  font-size: 12px;
}

/* Notifications */

.success-message,
.error-message {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 14px 18px;
  margin-bottom: 22px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 600;
  animation: fadeIn 0.3s ease-in-out;
}

.success-message {
  background: #ecfdf3;
  border: 1px solid #bbf7d0;
  color: #166534;
}

.success-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 23px;
  height: 23px;
  background: #16a34a;
  color: white;
  border-radius: 50%;
  font-size: 14px;
}

.error-message {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* User Table Card */

.table-card {
  background: white;
  border: 1px solid #e8edf3;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 3px 12px rgba(15, 41, 66, 0.04);
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 22px;
}

.table-header h2 {
  margin: 0 0 7px;
  color: #0f2942;
  font-size: 19px;
}

.table-header p {
  margin: 0;
  color: #94a3b8;
  font-size: 13px;
}

.record-count {
  padding: 7px 12px;
  background: #eff6ff;
  color: #1d63b8;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

/* Table */

.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13px;
}

thead {
  background: #f7f9fc;
}

th {
  color: #64748b;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 15px 14px;
  white-space: nowrap;
  border-bottom: 1px solid #e8edf3;
}

td {
  color: #475569;
  padding: 16px 14px;
  border-bottom: 1px solid #eef1f5;
  white-space: nowrap;
}

tbody tr {
  transition: background 0.15s ease;
}

tbody tr:hover {
  background: #f8fbff;
}

tbody tr:last-child td {
  border-bottom: none;
}

.user-id {
  color: #64748b;
  font-size: 12px;
  font-weight: 600;
}

.user-name {
  color: #0f2942;
  font-weight: 600;
}

.email-cell {
  color: #1d63b8;
}

/* Category Badges */

.category-badge {
  display: inline-block;
  padding: 5px 11px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
  background: #f1f5f9;
  color: #475569;
}

.category-badge.student {
  background: #e0f2fe;
  color: #0369a1;
}

.category-badge.academic {
  background: #ede9fe;
  color: #6d28d9;
}

.category-badge.staff {
  background: #dcfce7;
  color: #15803d;
}

.category-badge.other {
  background: #fef3c7;
  color: #92400e;
}

/* Loading and Empty States */

.status-message {
  text-align: center;
  padding: 22px;
  color: #1d63b8;
  font-size: 14px;
}

.empty-message {
  text-align: center;
  padding: 45px 20px;
  color: #64748b;
  white-space: normal;
}

.empty-message strong {
  display: block;
  color: #334155;
  margin-top: 10px;
  font-size: 15px;
}

.empty-message p {
  margin: 7px 0 0;
  font-size: 13px;
}

.empty-icon {
  font-size: 32px;
}

/* Table Footer */

.table-footer {
  padding-top: 17px;
  margin-top: 5px;
  border-top: 1px solid #eef1f5;
  color: #94a3b8;
  font-size: 12px;
}

/* Page Footer */

footer {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  color: #94a3b8;
  font-size: 12px;
}

.footer-separator {
  color: #cbd5e1;
}

/* Responsive Layout */

@media (max-width: 768px) {
  .page-container {
    padding: 28px 18px;
  }

  .page-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .page-heading h1 {
    font-size: 25px;
  }

  .header-actions {
    width: 100%;
  }

  .add-user-button,
  .refresh-button {
    flex: 1;
  }

  .statistics-grid {
    grid-template-columns: 1fr;
  }

  .table-card {
    padding: 18px;
  }
}

@media (max-width: 480px) {
  .page-container {
    padding: 22px 12px;
  }

  .header-actions {
    flex-direction: column;
  }

  .add-user-button,
  .refresh-button {
    width: 100%;
  }

  .table-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .table-card {
    padding: 14px;
  }

  footer {
    flex-wrap: wrap;
    font-size: 11px;
  }
}

/* Center Category Column */
th:nth-child(5),
td:nth-child(5) {
  text-align: center;
  min-width: 140px;
}

/* Keep table layout natural */
table {
  table-layout: auto;
}

/* Floating Add User Button */

.floating-add-button {
  position: fixed;
  right: 35px;
  bottom: 30px;
  z-index: 900;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 56px;
  height: 56px;
  padding: 0;

  border: none;
  border-radius: 50%;

  background: #1d63b8;
  color: #ffffff;

  cursor: pointer;

  box-shadow: 0 5px 18px rgba(29, 99, 184, 0.28);
  transition: all 0.2s ease;
}

.floating-add-button:hover {
  background: #174f91;
  transform: translateY(-3px);
  box-shadow: 0 8px 22px rgba(29, 99, 184, 0.35);
}

@media (max-width: 600px) {
  .floating-add-button {
    right: 18px;
    bottom: 20px;
    width: 50px;
    height: 50px;
  }
}
```

Implemented the main dashboard to display registered users retrieved from PostgreSQL.

Features implemented:

- Retrieve users using UserService.
- Display user records in an HTML table.
- Display total registered users.
- Display user ID, name, email, affiliation, category, and country.
- Refresh the user list.
- Display loading messages.
- Display error notifications.
- Display successful registration notifications.
- Display an empty-state message when there are no users.

Angular Signals are used to manage reactive interface states.

Examples of the signals implemented:

```typescript
users = signal<User[]>([]);
loading = signal<boolean>(false);
errorMessage = signal<string>('');
showAddUser = signal<boolean>(false);
successMessage = signal<string>('');
```

### 5.5 Implement Add User Component

The Add User Dashboard displays registered users retrieved from the Spring Boot backend.

**Files involved:**

- `src/app/add-user/add-user.ts`
- `src/app/add-user/add-user.html`
- `src/app/add-user/add-user.css`

#### 5.5.1 TypeScript Component

**File:** `src/app/add-user/add-user.ts`

Complete source code:

```typescript
import { Component, Output, EventEmitter, OnDestroy, signal } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { LucideX, LucideEye, LucideEyeOff, LucideCircleAlert } from '@lucide/angular';

import { UserService, CreateUserRequest } from '../user.service';

@Component({
  selector: 'app-add-user',
  imports: [FormsModule, LucideX, LucideEye, LucideEyeOff, LucideCircleAlert],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser implements OnDestroy {
  @Output() close = new EventEmitter<void>();
  @Output() userAdded = new EventEmitter<void>();

  private previousBodyOverflow = '';

  newUser = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    affiliation: '',
    category: '',
    country: '',
  };

  // Angular Signals
  isSubmitting = signal(false);
  errorMessage = signal('');
  showValidation = signal(false);

  showPassword = false;

  constructor(private userService: UserService) {
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  // Restore background scrolling when popup closes
  ngOnDestroy(): void {
    document.body.style.overflow = this.previousBodyOverflow;
  }

  onSubmit(): void {
    this.showValidation.set(true);

    if (this.isSubmitting()) {
      return;
    }

    // Check required fields
    if (
      !this.newUser.firstName.trim() ||
      !this.newUser.lastName.trim() ||
      !this.newUser.email.trim() ||
      !this.newUser.password ||
      !this.newUser.affiliation.trim() ||
      !this.newUser.category ||
      !this.newUser.country.trim()
    ) {
      return;
    }

    // Validate email format
    const emailPattern = /^[^@ ]+@[^@ .]+\.[^@ ]+$/;

    if (!emailPattern.test(this.newUser.email.trim())) {
      return;
    }

    // Validate password length
    if (this.newUser.password.length < 4) {
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');

    const userData: CreateUserRequest = {
      firstName: this.newUser.firstName.trim(),
      lastName: this.newUser.lastName.trim(),
      email: this.newUser.email.trim(),
      password_hash: this.newUser.password,
      affiliation: this.newUser.affiliation.trim(),
      category: this.newUser.category,
      country: this.newUser.country.trim(),
    };

    this.userService.createUser(userData).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.userAdded.emit();
      },

      error: (error) => {
        console.error('Error creating user:', error);

        this.errorMessage.set(error.error?.message || 'Unable to create user. Please try again.');

        this.isSubmitting.set(false);
      },
    });
  }
}
```

#### 5.5.2 HTML Template

**File:** `src/app/add-user/add-user.html`

Complete source code:

```html

<div class="modal-overlay">
  <div class="modal-content">

    <!-- Modal Header -->
    <div class="modal-header">
      <div class="modal-heading">
        <span class="modal-eyebrow">USER MANAGEMENT</span>
        <h2>Add New User</h2>
        <p>Enter all the required details to register a new user.</p>
      </div>

      <button
        type="button"
        class="close-button"
        (click)="close.emit()"
        aria-label="Close dialog">
        <svg lucideX [size]="20" [strokeWidth]="2"></svg>
      </button>
    </div>

    <!-- User Form -->
    <form #userForm="ngForm" (ngSubmit)="onSubmit()" novalidate>

      <div class="form-grid">

        <!-- First Name -->
        <div class="form-group">
          <label for="firstName">First Name <span>*</span></label>
          <input
            id="firstName"
            type="text"
            name="firstName"
            [(ngModel)]="newUser.firstName"
            #firstName="ngModel"
            placeholder="Enter first name"
            required>

          @if (firstName.invalid && (firstName.touched || showValidation())) {
            <small class="validation-error">First name is required.</small>
          }
        </div>

        <!-- Last Name -->
        <div class="form-group">
          <label for="lastName">Last Name <span>*</span></label>
          <input
            id="lastName"
            type="text"
            name="lastName"
            [(ngModel)]="newUser.lastName"
            #lastName="ngModel"
            placeholder="Enter last name"
            required>

          @if (lastName.invalid && (lastName.touched || showValidation())) {
            <small class="validation-error">Last name is required.</small>
          }
        </div>


        <!-- Email -->
        <div class="form-group full-width">
          <label for="email">Email Address <span>*</span></label>

          <input
            id="email"
            type="email"
            name="email"
            [(ngModel)]="newUser.email"
            #email="ngModel"
            placeholder="Enter email address"
            required
            email
            pattern="^[^@ ]+@[^@ .]+\.[^@ ]+$">

          @if (email.invalid && (email.dirty || email.touched || showValidation())) {
            <small class="validation-error">
              @if (email.errors?.['required']) {
                Email address is required.
              } @else {
                Please enter a valid email address (e.g. name@gmail.com).
              }
            </small>
          }
        </div>

        <!-- Password -->
        <div class="form-group full-width">
          <label for="password">Password <span>*</span></label>

          <div class="password-input-wrapper">
            <input
              id="password"
              [type]="showPassword ? 'text' : 'password'"
              name="password"
              [(ngModel)]="newUser.password"
              #password="ngModel"
              placeholder="Enter password (minimum 4 characters)"
              required
              minlength="4">

            <button
              type="button"
              class="toggle-password-button"
              (click)="showPassword = !showPassword"
              [attr.aria-label]="showPassword ? 'Hide password' : 'Show password'">

              @if (showPassword) {
                <svg lucideEyeOff [size]="20" [strokeWidth]="2"></svg>
              } @else {
                <svg lucideEye [size]="20" [strokeWidth]="2"></svg>
              }

            </button>
          </div>

          <small class="field-hint">
            Password must contain at least 4 characters.
          </small>

          @if (password.invalid && (password.touched || showValidation())) {
            <small class="validation-error">
              @if (password.errors?.['required']) {
                Password is required.
              } @else if (password.errors?.['minlength']) {
                Password must contain at least 4 characters.
              }
            </small>
          }
        </div>

        <!-- Affiliation -->
        <div class="form-group">
          <label for="affiliation">Affiliation <span>*</span></label>
          <input
            id="affiliation"
            type="text"
            name="affiliation"
            [(ngModel)]="newUser.affiliation"
            #affiliation="ngModel"
            placeholder="Enter affiliation"
            required>

          @if (affiliation.invalid && (affiliation.touched || showValidation())) {
            <small class="validation-error">Affiliation is required.</small>
          }
        </div>

        <!-- Category -->
        <div class="form-group">
          <label for="category">Category <span>*</span></label>
          <select
            id="category"
            name="category"
            [(ngModel)]="newUser.category"
            #category="ngModel"
            required>

            <option value="" disabled>Select category</option>
            <option value="student">Student</option>
            <option value="academic">Academic</option>
            <option value="staff">Staff</option>
            <option value="other">Other</option>
          </select>

          @if (category.invalid && (category.touched || showValidation())) {
            <small class="validation-error">Please select a category.</small>
          }
        </div>

        <!-- Country -->
        <div class="form-group full-width">
          <label for="country">Country <span>*</span></label>
          <input
            id="country"
            type="text"
            name="country"
            [(ngModel)]="newUser.country"
            #country="ngModel"
            placeholder="Enter country"
            required>

          @if (country.invalid && (country.touched || showValidation())) {
            <small class="validation-error">Country is required.</small>
          }
        </div>

      </div>

      <!-- Backend Error Notification -->
      @if (errorMessage()) {
        <div class="error-message">
          <svg lucideCircleAlert [size]="19" [strokeWidth]="2"></svg>
          <span>{{ errorMessage() }}</span>
        </div>
      }

      <!-- Modal Actions -->
      <div class="modal-actions">
        <button
          type="button"
          class="cancel-button"
          (click)="close.emit()">
          Cancel
        </button>

        <button
          type="submit"
          class="save-button"
          [disabled]="isSubmitting()">
          {{ isSubmitting() ? 'Saving...' : 'Save User' }}
        </button>
      </div>

    </form>

  </div>
</div>
```

#### 5.5.3 CSS Styling

**File:** `src/app/add-user/add-user.css`

Complete source code:

```css

/* Modal Overlay */

.modal-overlay {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 10px;
  background: rgba(15, 41, 66, 0.58);
  backdrop-filter: blur(3px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

/* Modal Container */

.modal-content {
  box-sizing: border-box;
  width: 100%;
  max-width: 680px;
  height: auto;
  min-height: min(650px, 96vh);
  max-height: 96vh;
  overflow-y: auto;
  padding: 32px 36px;
  background: #ffffff;
  border: 1px solid #e8edf3;
  border-radius: 14px;
  box-shadow: 0 15px 45px rgba(15, 41, 66, 0.18);
  animation: modalAppear 0.2s ease-out;
}

.modal-content * {
  box-sizing: border-box;
}

@keyframes modalAppear {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Header */

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
  padding-bottom: 22px;
  margin-bottom: 25px;
  border-bottom: 1px solid #eef1f5;
}

.modal-eyebrow {
  display: block;
  margin-bottom: 8px;
  color: #1d63b8;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.4px;
}

.modal-heading h2 {
  margin: 0 0 7px;
  color: #0f2942;
  font-size: 23px;
  font-weight: 700;
}

.modal-heading p {
  margin: 0;
  color: #64748b;
  font-size: 13px;
  line-height: 1.5;
}

.close-button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border: none;
  border-radius: 8px;
  background: #f1f5f9;
  color: #64748b;
  font-size: 24px;
  cursor: pointer;
}

.close-button:hover {
  background: #fee2e2;
  color: #dc2626;
}

/* Form Layout */

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
}

.full-width {
  grid-column: 1 / -1;
}

/* Labels */

.form-group label {
  margin-bottom: 8px;
  color: #334155;
  font-size: 13px;
  font-weight: 600;
}

.form-group label span {
  color: #dc2626;
}

/* All Input Fields */

.form-group input,
.form-group select {
  display: block;
  width: 100%;
  height: 44px;
  margin: 0;
  padding: 0 13px;
  border: 1px solid #dbe2ea;
  border-radius: 7px;
  background: #ffffff;
  color: #334155;
  font-family: Arial, sans-serif;
  font-size: 13px;
  box-shadow: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-group input::placeholder {
  color: #a0aaba;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #1d63b8;
  box-shadow: 0 0 0 3px rgba(29, 99, 184, 0.10);
}

/* Password Field */

.password-input-wrapper {
  position: relative;
  display: block;
  width: 100%;
}

.password-input-wrapper input {
  width: 100%;
  padding-right: 48px;
}

/* Hide the browser's built-in password reveal button */
.password-input-wrapper input::-ms-reveal,
.password-input-wrapper input::-ms-clear {
  display: none;
}

.toggle-password-button {
  position: absolute;
  top: 50%;
  right: 9px;
  transform: translateY(-50%);
  display: flex;
  justify-content: center;
  align-items: center;
  width: 30px;
  height: 30px;
  padding: 4px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: #64748b;
  cursor: pointer;
}

.toggle-password-button:hover {
  background: #eff6ff;
  color: #1d63b8;
}

.field-hint {
  margin-top: 7px;
  color: #94a3b8;
  font-size: 11px;
}

/* Error Notification */

.error-message {
  display: flex;
  align-items: center;
  gap: 10px;

  margin-top: 20px;
  padding: 13px 15px;

  border: 1px solid #fecaca;
  border-radius: 8px;

  background: #fef2f2;
  color: #b91c1c;

  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}

.error-message svg {
  flex-shrink: 0;
  color: #dc2626;
}

.error-message span {
  color: #b91c1c;
}

/* Footer Buttons */

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 11px;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid #eef1f5;
}

.cancel-button,
.save-button {
  min-width: 110px;
  height: 42px;
  padding: 0 18px;
  border: 1px solid transparent;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cancel-button {
  background: #ffffff;
  color: #475569;
  border-color: #dbe2ea;
}

.cancel-button:hover {
  background: #f8fafc;
  border-color: #94a3b8;
}

.save-button {
  background: #1d63b8;
  color: #ffffff;
  border-color: #1d63b8;
  box-shadow: 0 3px 8px rgba(29, 99, 184, 0.14);
}

.save-button:hover:not(:disabled) {
  background: #174f91;
}

.save-button:disabled {
  background: #94a3b8;
  border-color: #94a3b8;
  cursor: not-allowed;
  box-shadow: none;
}

/* Responsive Layout */

@media (max-width: 600px) {
  .modal-overlay {
    padding: 12px;
  }

  .modal-content {
    min-height: 0;
    max-height: 94vh;
    padding: 22px 18px;
  }

  .modal-heading h2 {
    font-size: 21px;
  }

  .form-grid {
    grid-template-columns: 1fr;
    gap: 17px;
  }

  .full-width {
    grid-column: auto;
  }

  .cancel-button,
  .save-button {
    flex: 1;
  }
}

/* Field Validation Messages */

.validation-error {
  display: block;
  margin-top: 6px;
  color: #dc2626;
  font-size: 11px;
  line-height: 1.4;
}

.form-group input.ng-invalid.ng-touched,
.form-group select.ng-invalid.ng-touched {
  border-color: #dc2626;
}
```

Created a separate Add User component to handle new user registration.

The component uses Angular `FormsModule` and `ngModel` for form handling.

The registration form contains seven fields:

1. First Name
2. Last Name
3. Email Address
4. Password
5. Affiliation
6. Category
7. Country

The form submits the user information through UserService using an HTTP POST request.

### 5.6 Implement Form Validation

Added frontend validation to prevent incomplete or invalid form submissions.

**Required-field validation**

All seven registration fields are required.

When a user clicks Save User without completing the required fields, Angular displays the corresponding validation messages.

**Email validation**

Implemented email validation using:

- HTML email input type.
- Angular email validation.
- HTML pattern validation.
- Additional email format checking in the submission method.

**Password validation**

The password must contain at least four characters.

The form displays a validation message when the password is too short.

**Validation behaviour**

The form uses:

```html
<form #userForm="ngForm"
      (ngSubmit)="onSubmit()"
      novalidate>
```

The `novalidate` attribute allows the application to display its own Angular validation messages instead of relying on the browser's default validation popups.

### 5.7 Implement Password Visibility Toggle

Added a password visibility button to the registration form.

Users can switch between hidden and visible password input.

The implementation uses:

```html
[type]="showPassword ? 'text' : 'password'"
```

This improves usability when entering passwords.

### 5.8 Implement Angular Signals for Form States

Used Angular Signals to manage form submission and validation states.

```typescript
isSubmitting = signal(false);
errorMessage = signal('');
showValidation = signal(false);
```

The signals are updated using `.set()` and accessed in the template using function-call syntax.

Examples:

```typescript
this.isSubmitting.set(true);
this.errorMessage.set('');
this.showValidation.set(true);
```

Template examples:

```html
@if (errorMessage()) {
  <div class="error-message">
    {{ errorMessage() }}
  </div>
}
```

This approach also resolved an issue where backend error messages did not immediately appear after unsuccessful registration.

The previous implementation used ordinary variables and `ChangeDetectorRef`. It was replaced with Angular Signals, removing the need for manual change detection in this component.

### 5.9 Implement Registration Success and Error Notifications

Added feedback messages to inform users about registration results.

**Successful registration:**

- Close the Add User popup.
- Display a success notification.
- Refresh the user list.
- Update the total registered user count.

**Unsuccessful registration:**

- Keep the popup open.
- Display the backend error message.
- Allow the user to correct the information.

### 5.10 Implement Popup Background Scroll Lock

Modified the Add User component to prevent the background page from scrolling while the registration popup is open.

The previous body overflow value is stored when the component is created.

When the component is destroyed, the original body overflow value is restored through `ngOnDestroy()`.

### 5.11 Install Lucide Angular Icons

Initially attempted to install `lucide-angular`, but npm returned an ERESOLVE dependency conflict because of Angular version compatibility.

Resolved the installation issue by using:

```bash
npm install @lucide/angular
```

The package was installed successfully.

Lucide icons were integrated into the dashboard and Add User component.

Icons used include:

- Plus
- RefreshCw
- Users
- CircleCheck
- CircleAlert
- X
- Eye
- EyeOff

---

## 6. Backend Implementation

### 6.1 Create User Response DTO

Created the `UserResponse` DTO to control the user information returned by the REST API.

The DTO maps the User entity into a response object.

It includes fields such as:

- User ID
- Email
- First Name
- Last Name
- Affiliation
- Country
- Category
- ORCID
- Email verification status
- Created timestamp
- Updated timestamp

One important improvement is that `password_hash` is excluded from API responses.

This prevents password hashes from being exposed when retrieving user records.

```java

package my.junhang.userlistdemo.dto;

import my.junhang.userlistdemo.model.User;
import java.time.LocalDateTime;

public class UserResponse {

    private Long userId;
    private String email;
    private String firstName;
    private String lastName;
    private String affiliation;
    private String country;
    private String category;
    private String orcid;
    private boolean is_email_verified;
    private LocalDateTime created_at;
    private LocalDateTime updated_at;

    // Constructor: Convert User entity into UserResponse DTO
    public UserResponse(User user) {
        this.userId = user.getUserId();
        this.email = user.getEmail();
        this.firstName = user.getFirstName();
        this.lastName = user.getLastName();
        this.affiliation = user.getAffiliation();
        this.country = user.getCountry();
        this.category = user.getCategory();
        this.orcid = user.getOrcid();
        this.is_email_verified = user.isIs_email_verified();
        this.created_at = user.getCreated_at();
        this.updated_at = user.getUpdated_at();
    }

    // Getters
    public Long getUserId() { return userId; }
    public String getEmail() { return email; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getAffiliation() { return affiliation; }
    public String getCountry() { return country; }
    public String getCategory() { return category; }
    public String getOrcid() { return orcid; }
    public boolean isIs_email_verified() { return is_email_verified; }
    public LocalDateTime getCreated_at() { return created_at; }
    public LocalDateTime getUpdated_at() { return updated_at; }
}
```

### 6.2 Modify User Repository

**Modified file:**

`UserRepository.java`

Added the following method:

```java
boolean existsByEmail(String email);
```

This method checks whether an email address already exists in PostgreSQL.

It is used by the registration process to prevent duplicate email addresses.

The repository also provides access to Spring Data JPA database operations through `JpaRepository`.

```java

package my.junhang.userlistdemo.repository;

import my.junhang.userlistdemo.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

    Page<User> findByCategory(String category, Pageable pageable);

    // Check whether an email already exists
    boolean existsByEmail(String email);
}
```

### 6.3 Modify User Controller

**Modified file:**

`UserController.java`

Implemented and updated the REST API endpoints.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/users` | Retrieve all users |
| GET | `/users/{id}` | Retrieve a user by ID |
| POST | `/users` | Register a new user |
| PUT | `/users/{id}` | Update an existing user |
| DELETE | `/users/{id}` | Delete a user |
| GET | `/users/page` | Retrieve paginated users |
| GET | `/users/search?category=student` | Search users by category |

```java
package my.junhang.userlistdemo.controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import my.junhang.userlistdemo.model.User;
import my.junhang.userlistdemo.repository.UserRepository;
import my.junhang.userlistdemo.dto.UserResponse;
import my.junhang.userlistdemo.exception.UserNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.data.domain.PageRequest;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/users")
public class UserController {

    private final UserRepository repo;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UserController(UserRepository repo) {
        this.repo = repo;
    }

    // 1. READ all users (oldest first)
    @GetMapping
    public List<UserResponse> getAllUsers() {
        return repo.findAll(Sort.by(Sort.Direction.ASC, "userId"))
                .stream()
                .map(UserResponse::new)
                .toList();
    }

    // 2. READ one user by ID
    @GetMapping("/{id}")
    public UserResponse getUserById(@PathVariable Long id) {
        User user = repo.findById(id)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with ID " + id
                        ));

        return new UserResponse(user);
    }

    // 3. CREATE new user
    @PostMapping
    public ResponseEntity<?> createUser(@Valid @RequestBody User newUser) {

        // Check whether the email already exists
        if (repo.existsByEmail(newUser.getEmail())) {

            return ResponseEntity
                    .status(409)
                    .body(Map.of(
                            "message",
                            "This email address is already registered. Please use another email address."
                    ));
        }

        // Hash the password before saving
        String hashedPassword =
                passwordEncoder.encode(newUser.getPassword_hash());

        newUser.setPassword_hash(hashedPassword);

        // Save the new user
        User savedUser = repo.save(newUser);

        // Return user information without the password hash
        return ResponseEntity.ok(new UserResponse(savedUser));
    }


    // 4. UPDATE existing user
    @PutMapping("/{id}")
    public UserResponse updateUser(
            @PathVariable Long id,
            @Valid @RequestBody User updatedUser) {

        User user = repo.findById(id)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with ID " + id
                        ));

        user.setEmail(updatedUser.getEmail());
        user.setFirstName(updatedUser.getFirstName());
        user.setLastName(updatedUser.getLastName());
        user.setCountry(updatedUser.getCountry());
        user.setCategory(updatedUser.getCategory());
        user.setAffiliation(updatedUser.getAffiliation());
        user.setOrcid(updatedUser.getOrcid());
        user.setIs_email_verified(updatedUser.isIs_email_verified());

        // Save the updated user
        User savedUser = repo.save(user);

        // Return user information without the password hash
        return new UserResponse(savedUser);
    }


    // 5. DELETE a user
    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            throw new UserNotFoundException("User not found with ID " + id);
        }
        repo.deleteById(id);
        return "User deleted successfully with ID: " + id;
    }


    @GetMapping("/page")
    public Page<UserResponse> getUsersPaged(
            @PageableDefault(
                    page = 0,
                    size = 5,
                    sort = "userId",
                    direction = Sort.Direction.ASC
            )
            Pageable pageable) {

        return repo.findAll(normalizeSort(pageable))
                .map(UserResponse::new);
    }


    @GetMapping("/search")
    public Page<UserResponse> searchByCategory(
            @RequestParam String category,
            @PageableDefault(
                    page = 0,
                    size = 5,
                    sort = "userId",
                    direction = Sort.Direction.ASC
            )
            Pageable pageable) {

        return repo.findByCategory(category, normalizeSort(pageable))
                .map(UserResponse::new);
    }


    private Pageable normalizeSort(Pageable pageable) {

        Sort mappedSort = Sort.by(
                pageable.getSort().stream().map(order -> {

                    String property = switch (order.getProperty()) {
                        case "user_id" -> "userId";
                        case "first_name" -> "firstName";
                        case "last_name" -> "lastName";
                        default -> order.getProperty();
                    };

                    return new Sort.Order(order.getDirection(), property);

                }).toList()
        );

        return PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                mappedSort
        );
    }
}
```

### 6.4 Implement User Registration

Modified the POST `/users` endpoint to process new user registrations.

The registration process includes:

1. Receive the user information from Angular.
2. Validate the incoming request.
3. Check whether the email already exists.
4. Hash the password using BCrypt.
5. Save the user record to PostgreSQL.
6. Return the saved user information through UserResponse.

### 6.5 Implement Password Hashing Using BCrypt

Integrated BCrypt password hashing into the registration process.

Instead of storing the original password as plain text, the backend hashes the password before saving it.

The password hash is stored in PostgreSQL.

The API response does not include the password hash.

### 6.6 Implement Duplicate Email Validation

Modified UserRepository and UserController to prevent duplicate email registration.

The repository checks whether the submitted email already exists.

If the email is already registered:

- The backend does not save another user.
- The backend returns HTTP status `409 Conflict`.
- A descriptive error message is returned to Angular.

Example error response:

```json
{
  "message": "This email address is already registered. Please use another email address."
}
```

The Angular Add User component displays this message inside the popup.

### 6.7 Implement User ID Sorting

Modified the GET `/users` endpoint to display users in ascending User ID order.

Implemented using:

```java
repo.findAll(Sort.by(Sort.Direction.ASC, "userId"))
```

This ensures that user records are retrieved from the smallest ID to the largest ID.

The sorting modification was tested successfully.

### 6.8 Implement Pagination and Category Search

The backend includes paginated user retrieval and category-based search endpoints.

The pagination endpoint supports retrieving users in smaller groups instead of returning every record at once.

The category search endpoint filters user records based on the requested category.

The implemented endpoints include:

```text
GET /users/page
GET /users/search?category=student
```

The pagination and category search endpoints were tested during backend development.

---

## 7. Database Integration

### 7.1 PostgreSQL Configuration

Connected Spring Boot to a PostgreSQL database.

Database configuration:

| Configuration | Value |
|---|---|
| Database | userlist |
| Host | localhost |
| Port | 5432 |
| Main table | users |

### 7.2 User Table

The `users` table stores registered user information.

The user information includes:

- user_id
- email
- password_hash
- first_name
- last_name
- affiliation
- country
- category
- orcid
- is_email_verified
- created_at
- updated_at

### 7.3 Automatic User ID Generation

User IDs are generated automatically by PostgreSQL when a new user is inserted.

The backend uses the generated ID when returning the newly created user.

During testing, we also learned that deleting database records does not automatically reset the PostgreSQL sequence.

The sequence must be reset separately when restoring a test database to a particular starting ID.

### 7.4 Verify User Records

Used SQL queries to inspect and verify database records.

Retrieve all users:

```sql
SELECT *
FROM users
ORDER BY user_id ASC;
```

Retrieve the total number of users:

```sql
SELECT COUNT(*)
FROM users;
```

Retrieve the highest user ID:

```sql
SELECT MAX(user_id)
FROM users;
```

Retrieve a specific user:

```sql
SELECT *
FROM users
WHERE user_id = 1;
```

---

## 8. Frontend and Backend Integration

The Angular frontend communicates with Spring Boot through the UserService.

The main integration process is:

### Retrieve Users

```text
Angular User List
       |
       v
UserService.getUsers()
       |
       v
GET http://localhost:8080/users
       |
       v
Spring Boot UserController
       |
       v
UserRepository
       |
       v
PostgreSQL
       |
       v
Return UserResponse records
       |
       v
Display users in Angular
```

### Register New User

```text
Angular Add User Form
       |
       v
UserService.createUser()
       |
       v
POST http://localhost:8080/users
       |
       v
Spring Boot UserController
       |
       v
Check duplicate email
       |
       v
Hash password using BCrypt
       |
       v
Save user using UserRepository
       |
       v
PostgreSQL
       |
       v
Return UserResponse
       |
       v
Close popup and refresh dashboard
```

### Handle Duplicate Email

```text
User submits registration
       |
       v
Spring Boot checks email
       |
       v
Email already exists?
       |
       +---- YES
       |      |
       |      v
       |   HTTP 409 Conflict
       |      |
       |      v
       |   Angular displays error
       |
       +---- NO
              |
              v
         Hash password
              |
              v
         Save user
              |
              v
         Return successful response
```

---

## 9. User Interface Improvements

Several interface improvements were implemented throughout the tutorial.

### 9.1 Dashboard Redesign

Updated the dashboard layout using HTML and CSS.

Improvements include:

- Improved page header.
- User statistics card.
- Better table layout.
- Improved spacing and alignment.
- Category badges.
- Loading and empty states.
- Success and error notifications.

### 9.2 Floating Add User Button

Added a floating Add User button at the bottom-right corner.

The button displays only a plus icon.

Implemented using:

- CSS `position: fixed`.
- Angular Signals.
- JavaScript `IntersectionObserver`.

The IntersectionObserver monitors whether the original Add New User button in the header is visible.

When the original button is no longer visible, the floating button can appear.

The floating button is hidden while the Add User popup is open.

### 9.3 Scroll to Top

Implemented a scroll-to-top function when the Add User popup is closed or a user is successfully registered.

```typescript
scrollToTop(): void {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
}
```

### 9.4 Responsive Design

Updated the dashboard CSS to support different screen sizes.

Responsive styles were added for smaller screens, including tablet and mobile layouts.

### 9.5 Lucide Icons

Replaced interface icons with Lucide Angular icons to maintain a consistent visual appearance.

---

## 10. Testing and Verification

The following functionality was tested during development.

| Test Case | Expected Result | Status |
|---|---|---|
| Retrieve all users | User records displayed in Angular | Passed |
| Retrieve user by ID | Correct user record returned | Passed |
| Add a new user | User saved to PostgreSQL | Passed |
| Empty form submission | Required-field messages displayed | Passed |
| Email format validation | Invalid email format rejected by frontend validation | Implemented; further verification needed |
| Minimum password length | Password shorter than four characters rejected | Implemented |
| Duplicate email registration | HTTP 409 error displayed in Angular | Passed |
| Password hashing | Password stored using BCrypt | Passed |
| User list refresh | Latest user records retrieved | Passed |
| Ascending user ID sorting | Users displayed in ascending order | Passed |
| Pagination | User records retrieved by page | Tested |
| Category search | Users filtered by category | Tested |
| Registration success notification | Success message displayed | Implemented |
| Backend error notification | Error message displayed in popup | Passed |

---

## 11. Problems Encountered and Solutions

This section records some of the problems encountered during development and how they were resolved.

### 11.1 Angular HTTP Client Configuration

**Problem:**

The Angular frontend needed to communicate with the Spring Boot REST API.

**Solution:**

Configured `provideHttpClient()` in `app.config.ts` and created UserService to handle HTTP requests.

### 11.2 Lucide Angular Installation Error

**Problem:**

Installing `lucide-angular` resulted in an npm ERESOLVE dependency conflict because of Angular version compatibility.

**Solution:**

Used the compatible package:

```bash
npm install @lucide/angular
```

The installation completed successfully.

### 11.3 Backend Password Exposure

**Problem:**

User information should not expose password hashes in API responses.

**Solution:**

Created the UserResponse DTO to control the information returned by the backend.

### 11.4 Duplicate Email Registration

**Problem:**

The application needed to prevent users from registering with an email address that already existed.

**Solution:**

Added `existsByEmail()` to UserRepository and implemented duplicate email checking in UserController.

The backend returns HTTP 409 Conflict when the email is already registered.

### 11.5 Backend Error Message Not Updating Immediately

**Problem:**

After a duplicate email submission, the error message did not appear immediately. It only appeared after interacting with the email field again.

**Solution:**

Converted the following properties in AddUser into Angular Signals:

```typescript
isSubmitting = signal(false);
errorMessage = signal('');
showValidation = signal(false);
```

Removed `ChangeDetectorRef` and used `.set()` to update the values.

This resolved the immediate error-message update issue.

### 11.6 User ID Sequence After Deleting Records

**Problem:**

Deleting user records did not reset the PostgreSQL sequence. New registrations continued receiving higher IDs even when the highest existing record had been deleted.

**Solution:**

Used PostgreSQL `setval()` to reset the sequence based on the highest existing user ID.

Example:

```sql
SELECT setval(
    pg_get_serial_sequence('users', 'user_id'),
    (SELECT MAX(user_id) FROM users),
    true
);
```

This resets the sequence so that the next generated ID is one greater than the current maximum ID.

### 11.7 User List Sorting

**Problem:**

The user list initially displayed records in descending User ID order.

**Solution:**

Modified the GET `/users` endpoint to use:

```java
Sort.by(Sort.Direction.ASC, "userId")
```

The dashboard then displayed users in ascending order.

---

## 12. Learning Outcomes

Through this tutorial, I gained practical experience in:

### Angular Development
- Creating standalone Angular components.
- Understanding Angular project structure.
- Creating TypeScript interfaces.
- Creating and using Angular services.
- Using Angular Signals.
- Working with Angular FormsModule.
- Implementing form validation.
- Handling HTTP requests.
- Updating the interface based on API responses.

### Spring Boot Development
- Creating REST API endpoints.
- Understanding Controller and Repository responsibilities.
- Using Spring Data JPA.
- Creating DTOs.
- Handling POST, GET, PUT, and DELETE requests.
- Implementing duplicate email checking.
- Hashing passwords using BCrypt.
- Returning appropriate HTTP status codes.

### PostgreSQL
- Connecting Spring Boot to PostgreSQL.
- Understanding relational database tables.
- Retrieving and inserting records.
- Checking database records using SQL.
- Understanding automatically generated IDs and sequences.

### Full-Stack Integration
- Connecting Angular with Spring Boot.
- Sending and receiving JSON data.
- Handling successful and unsuccessful API responses.
- Debugging frontend and backend integration issues.

---

## 13. Future Improvements

Potential improvements for future development include:

- Implement an Edit User interface.
- Implement a Delete User interface with confirmation.
- Add user search and filtering in Angular.
- Add frontend pagination.
- Improve backend validation.
- Add automated frontend and backend integration tests.
- Improve accessibility and responsive design.
- Add user authentication and role-based access control.

---

## Author

**Yap Jun Hang**

This repository is maintained as a learning reference for Angular, Spring Boot, and PostgreSQL full-stack development.
