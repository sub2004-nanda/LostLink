# LostLink – System Architecture

## 1. Overview

LostLink follows a MERN-stack architecture consisting of a React frontend, Express backend, Node.js runtime, and MongoDB database.

## 2. Architecture Flow

```text
         USER
           |
           v
     REACT FRONTEND
       (Vite)
           |
           v
      AXIOS CLIENT
           |
           v
     EXPRESS SERVER
           |
           v
       API ROUTES
           |
           v
      MIDDLEWARE
           |
           v
      CONTROLLERS
           |
           v
        MODELS
           |
           v
       MONGODB
```

## 3. Frontend

The frontend is developed using React and Vite.

Main responsibilities:
- Display application pages.
- Manage authentication state.
- Handle forms and user input.
- Communicate with backend APIs.
- Display item reports and possible matches.
- Manage claims and dashboard information.

## 4. Backend

The backend uses Node.js and Express.js.

Main responsibilities:
- Handle HTTP requests.
- Authenticate users.
- Validate input.
- Apply ownership and authorization checks.
- Manage item and claim operations.
- Communicate with MongoDB.

## 5. Database

MongoDB stores application information.

Main collections:
- Users
- Items
- Claims

Mongoose is used for schema definition and database operations.

## 6. Authentication Flow

1. User registers or logs in.
2. Backend verifies credentials.
3. Passwords are securely hashed using bcrypt.
4. Backend generates a JWT.
5. Frontend stores the authentication token.
6. Axios attaches the token to protected API requests.
7. Backend middleware verifies the token.
8. Unauthorized requests are rejected.

## 7. Item Management Flow

1. User submits a Lost or Found report.
2. Backend validates the request.
3. Item information is stored in MongoDB.
4. Other users can browse and search reports.
5. Owners can manage their own reports.

## 8. Matching Flow

LostLink compares Lost and Found reports using:
- Item name similarity.
- Category.
- Location.
- Opposite report types.

Potential matches are displayed when they satisfy the matching threshold.

## 9. Claim Flow

1. A user finds a potentially matching Found Item.
2. The user submits a claim with supporting information.
3. The item owner reviews the claim.
4. The owner approves or rejects it.
5. Contact information becomes available after approval.
6. The item can subsequently be marked as returned.