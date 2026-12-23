# LostLink – API Documentation

## 1. Introduction

LostLink provides RESTful APIs for user authentication, item reporting, searching, matching, claims management, and dashboard statistics.

### Base URL

```text
http://localhost:5000/api
```

### Authentication

Protected endpoints require a JWT token in the Authorization header.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Common HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve information |
| POST | Create a resource |
| PATCH | Update an existing resource |
| DELETE | Remove a resource |

---

## 2. Authentication APIs

Base path: `/api/auth`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/register` | No | Register a new user |
| POST | `/login` | No | Authenticate an existing user |
| GET | `/me` | Yes | Retrieve the logged-in user's information |

### POST /api/auth/register

Registers a new user account.

### POST /api/auth/login

Authenticates a user and returns authentication information.

### GET /api/auth/me

Returns the currently authenticated user's account information.

---

## 3. Metadata and Dashboard APIs

Base path: `/api`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/health` | No | Check server and database health |
| GET | `/meta` | No | Retrieve application metadata |
| GET | `/stats` | Yes | Retrieve dashboard statistics |

### GET /api/health

Checks whether the API server and database are operational.

Example response:

```json
{
  "status": "ok",
  "database": "connected"
}
```

### GET /api/meta

Returns available item categories and campus locations.

Example response:

```json
{
  "categories": [
    "ID Card",
    "Wallet",
    "Phone",
    "Earphones",
    "Books",
    "Keys",
    "Bag",
    "Other"
  ],
  "locations": [
    "Library",
    "Canteen",
    "Classroom Block",
    "Laboratory",
    "Hostel",
    "Sports Ground",
    "Parking",
    "Auditorium",
    "Other"
  ]
}
```

### GET /api/stats

Returns statistics for the authenticated user's dashboard.

---

## 4. Item Management APIs

Base path: `/api/items`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/` | No | Browse and search items |
| POST | `/` | Yes | Create a Lost or Found item |
| GET | `/mine` | Yes | Retrieve the user's own reports |
| GET | `/:id` | Yes | Retrieve item details |
| PATCH | `/:id` | Yes | Update an item |
| DELETE | `/:id` | Yes | Delete an item |
| PATCH | `/:id/status` | Yes | Update item status |
| GET | `/:id/matches` | Yes | Find possible matching items |
| POST | `/:id/claims` | Yes | Submit a claim |
| GET | `/:id/claims` | Yes | Retrieve claims for an item |

### GET /api/items

Retrieves available item reports.

Supported query filters include:

- `q` – Search query.
- `type` – Lost or Found.
- `status` – Item status.
- `category` – Item category.
- `location` – Campus location.
- `page` – Page number.

The API supports pagination.

### POST /api/items

Creates a new Lost or Found item report.

Requires authentication.

### GET /api/items/mine

Retrieves reports created by the logged-in user.

### GET /api/items/:id

Retrieves detailed information about a particular item.

### PATCH /api/items/:id

Updates an existing item. Only its owner is authorized to modify it.

### DELETE /api/items/:id

Deletes an item report. Ownership authorization is required.

### PATCH /api/items/:id/status

Updates the status of an item.

### GET /api/items/:id/matches

Finds potential matches between Lost and Found reports.

The matching logic considers item name similarity, category, and location.

### POST /api/items/:id/claims

Allows an authenticated user to submit a claim for a Found Item.

### GET /api/items/:id/claims

Retrieves claims associated with an item. Access is restricted according to ownership and authorization rules.

---

## 5. Claim Management APIs

Base path: `/api/claims`

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/mine` | Yes | Retrieve the user's claims |
| PATCH | `/:id` | Yes | Approve or reject a claim |
| GET | `/:id/contact` | Yes | Retrieve approved claim contact information |

### GET /api/claims/mine

Retrieves claims submitted by the authenticated user.

### PATCH /api/claims/:id

Allows the item owner to approve or reject a claim.

The claim decision is updated according to the submitted request.

### GET /api/claims/:id/contact

Provides contact information for the claimant and item reporter after claim approval, subject to authorization.

---

## 6. Authentication and Security

LostLink implements several security mechanisms:

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Authentication middleware.
- Ownership checks for item management.
- Claim approval restricted to the item owner.
- Contact information restricted to approved claims.
- Input validation.
- Centralized error handling.

---

## 7. Error Handling

The application uses HTTP status codes to communicate API results.

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required |
| 403 | Access forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 500 | Internal server error |

Example unauthorized response:

```json
{
  "message": "Please log in"
}
```

---

## 8. API Testing

The following endpoints have been manually checked:

| Endpoint | Test Result |
|---|---|
| GET `/api/health` | Passed |
| GET `/api/meta` | Passed |
| GET `/api/stats` without authentication | Correctly restricted |
| Authentication APIs | Manually tested |
| Item management APIs | Manually tested |
| Claim management APIs | Manually tested |
| Possible Matches API | Manually tested |

---

## 9. Conclusion

The LostLink REST API provides the backend functionality required for campus Lost and Found management.

It supports authentication, item reporting, searching, matching, claim processing, and dashboard statistics through organized API routes and controllers.