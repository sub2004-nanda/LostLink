# LostLink – Campus Lost & Found Management System

LostLink is a MERN-stack web application designed to simplify the process of reporting, finding, claiming, and returning lost belongings within a college campus.

It provides a centralized platform where students can report lost or found items, browse available reports, discover possible matches, and communicate through a secure claim approval system.

## Features

### Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and session management.

### Item Management
- Report lost items.
- Report found items.
- Browse available items.
- Search and filter item reports.
- View detailed item information.
- Edit and delete your own reports.
- Update item status.

### Possible Matches
- Automatically identifies potential Lost and Found matches.
- Compares item names, categories, and locations.
- Displays relevant matching reports.

### Claim Management
- Submit claims for found items.
- Provide proof or explanations.
- Approve or reject claims.
- Reveal contact information after claim approval.
- Track claim status.

### Dashboard
- View item statistics.
- Access personal reports.
- Manage claims.
- Track item statuses.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Authentication & Security**
- JSON Web Token (JWT)
- bcrypt
- Express Validator

## Project Architecture

LostLink follows the Model-View-Controller (MVC) architecture on the backend.

- Models: Define MongoDB schemas.
- Views: React frontend components and pages.
- Controllers: Handle application logic and API requests.
- Routes: Define API endpoints.
- Middleware: Handle authentication, validation, and errors.
- Utils: Contain reusable helper functions.

## Project Structure

```text
lostlink/
├── client/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── pages/
│       └── App.jsx
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   └── scripts/
│
├── docs/
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites
- Node.js 22.12 or later.
- npm.
- MongoDB database.
- Git.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd lostlink
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d
```

### 3. Start Backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start Frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Overview

| Module | Main Operations |
|---|---|
| Authentication | Register, Login, Current User |
| Items | Create, Read, Update, Delete |
| Item Search | Search, Filter, Browse |
| Matching | Find Possible Matches |
| Claims | Submit, Approve, Reject |
| Dashboard | Retrieve Statistics |

Detailed API documentation is available in `docs/api-documentation.md`.

## Testing

The following workflows have been manually tested:

- User registration and login.
- Lost and Found item reporting.
- Item browsing and details.
- Claim submission.
- Claim approval and rejection.
- Possible Matches.
- Contact information visibility after approval.
- Protected dashboard access after logout.
- Required-field validation.
- Frontend production build.
- Backend health and metadata endpoints.

See `docs/testing-report.md` for details.

## AI-Assisted Development

Code0 was used during development to analyse the project architecture.

The developer independently reviewed the project structure, tested application workflows, and verified the implementation.

Further Code0 reviews and their outcomes will be documented in `docs/codezero-log.md`.

## Future Enhancements

- Image uploads for reported items.
- Email notifications for possible matches.
- Advanced matching techniques.
- Administrative dashboard.
- Mobile-friendly improvements.

## Author

Developed as a campus lost and found management project using the MERN stack.
<img width="1299" height="679" alt="Screenshot 2026-12-23 180158" src="https://github.com/user-attachments/assets/9db13b9a-649d-46c7-9c6e-a2e8076905cc" />
<img width="1291" height="664" alt="Screenshot 2026-12-23 185906" src="https://github.com/user-attachments/assets/7b7d73d9-b29f-494e-b3ab-b4021308a374" />
<img width="1365" height="748" alt="Screenshot 2026-12-23 185920" src="https://github.com/user-attachments/assets/46cb20eb-547a-4f03-8920-60fe793147bc" />
<img width="995" height="565" alt="Screenshot 2026-12-24 140648" src="https://github.com/user-attachments/assets/0ead0fcb-36ba-4aeb-aea7-6afdd9682ebf" />
<img width="1080" height="609" alt="Screenshot 2026-12-24 140837" src="https://github.com/user-attachments/assets/10e75624-8bdb-4adf-bc45-c9a936946d37" />
<img width="1178" height="558" alt="Screenshot 2026-12-24 141025" src="https://github.com/user-attachments/assets/79197e28-c85a-4cf9-940d-f84360819c0d" />
