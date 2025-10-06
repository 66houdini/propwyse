# User Management Frontend

A Next.js frontend application for managing users, built with mocked API responses using Prism, and fully containerized with Docker.

## 🚀 Features

- ✅ **Full CRUD Operations**: Create, Read, Update, and Delete users
- ✅ **Mocked API**: Uses Stoplight Prism to mock API responses based on OpenAPI spec
- ✅ **Docker Setup**: Complete containerization with Docker Compose
- ✅ **Modern UI**: Built with Next.js 15 and Tailwind CSS
- ✅ **Type-Safe**: Written in TypeScript with proper type definitions

## 📋 Prerequisites

- Docker Desktop (or Docker Engine + Docker Compose)
- Node.js 20+ and npm (for local development only)

## 🏃 Quick Start

### Using Docker Compose (Recommended)

1. Clone the repository and navigate to the project directory

2. Start the application:

```bash
docker-compose up --build
```

3. Open your browser and visit:

   - **Frontend**: http://localhost:3000
   - **Mock API**: http://localhost:4010

4. To stop the application:

```bash
docker-compose down
```

That's it! The entire application (frontend + mock API) should be running.

## 🛠️ Local Development (Without Docker)

If you want to run the application locally for development:

1. Install dependencies:

```bash
npm install
```

2. Start the mock API server (in a separate terminal):

```bash
npx @stoplight/prism-cli mock openapi.yaml --port 4010
```

3. Start the Next.js development server:

```bash
npm run dev
```

4. Visit http://localhost:3000

## 📁 Project Structure

```
.
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with navigation
│   │   ├── page.tsx            # Home page
│   │   └── users/
│   │       ├── page.tsx        # Users list page
│   │       ├── create/
│   │       │   └── page.tsx    # Create user page
│   │       └── [id]/
│   │           └── page.tsx    # View/Edit/Delete user page
│   └── lib/
│       └── api.ts              # API client with all CRUD operations
├── openapi.yaml                # OpenAPI specification
├── Dockerfile                  # Multi-stage Docker build
├── docker-compose.yml          # Docker Compose configuration
└── package.json                # Dependencies and scripts
```

## 🔧 Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **HTTP Client**: Axios
- **Mock API**: Stoplight Prism
- **Containerization**: Docker & Docker Compose

## 🌐 API Endpoints

The application interacts with the following endpoints (mocked by Prism):

- `GET /users` - Get all users
- `POST /users` - Create a new user
- `GET /users/{id}` - Get a user by ID
- `PUT /users/{id}` - Update a user
- `DELETE /users/{id}` - Delete a user

## 🎨 UI Pages

1. **Home** (`/`) - Welcome page with navigation
2. **Users List** (`/users`) - View all users
3. **Create User** (`/users/create`) - Form to create a new user
4. **User Details** (`/users/[id]`) - View, edit, or delete a specific user

## 🐳 Docker Details

### Multi-Stage Build

The Dockerfile uses a multi-stage build to optimize the image size:

1. **deps**: Installs dependencies
2. **builder**: Builds the Next.js application
3. **runner**: Production-ready runtime image

### Docker Compose Services

- **frontend**: The Next.js application (port 3000)
- **mock-api**: Prism mock server (port 4010)

The frontend service depends on the mock-api service and is configured to communicate with it via Docker networking.

## 🔍 Key Features Explained

### Mocked API Responses

Prism generates realistic mock responses based on the OpenAPI schema:

- Automatically generates UUIDs for user IDs
- Generates valid email addresses
- Creates ISO 8601 formatted timestamps
- Returns appropriate HTTP status codes

### Client-Side Rendering

All pages use `"use client"` directive for client-side data fetching, providing:

- Loading states
- Error handling
- Interactive forms
- Real-time updates

### Type Safety

The application uses TypeScript interfaces matching the OpenAPI schema:

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}
```

## 📝 Environment Variables

The application uses the following environment variable:

- `NEXT_PUBLIC_API_BASE_URL`: Base URL for the API (default: `http://localhost:4010`)

In Docker Compose, this is automatically set to `http://mock-api:4010` for internal Docker networking.

## 🧪 Testing the Application

1. **Create a user**: Click "Create User" and fill in the form
2. **View all users**: Navigate to the Users page to see the list
3. **View user details**: Click on any user card
4. **Edit a user**: Click "Edit" on the user details page
5. **Delete a user**: Click "Delete" on the user details page

> **Note**: Since this is a mock API, data is not persisted. Prism generates new mock data for each request based on the OpenAPI schema.

## 🚨 Known Limitations

- **No Persistence**: Mock API doesn't persist data between requests
- **Dynamic Mocks**: Prism generates new random data each time
- **No Authentication**: This is a demo application without auth

## 🤔 Assumptions Made

1. The application should work entirely with mocked data (no real backend required)
2. User IDs are UUIDs (as specified in the OpenAPI schema)
3. Basic client-side form validation is sufficient
4. No authentication or authorization is required
5. The application should be fully functional via `docker-compose up`

## 📦 Building for Production

To build the Docker image manually:

```bash
docker build -t user-management-frontend .
```

To run the production build:

```bash
docker run -p 3000:3000 user-management-frontend
```

## 🐛 Troubleshooting

**Frontend can't connect to API:**

- Ensure both services are running via `docker-compose up`
- Check that port 4010 is not being used by another process

**Docker build fails:**

- Clear Docker cache: `docker-compose build --no-cache`
- Ensure you have enough disk space

**Changes not reflecting:**

- Rebuild the containers: `docker-compose up --build`

## 📧 Contact

For questions or issues, please refer to the project repository or contact the development team.

---

Built with ❤️ using Next.js, Prism, and Docker
