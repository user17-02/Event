# Eventsy - Event Management System

This project is a full-stack Event Management System with a React frontend and Node.js/Express backend.

## Features

- **Public Frontend:** Landing page, services, events listing, contact form.
- **Admin Dashboard:** Manage events (Create, Read, Update, Delete), view stats.
- **Authentication:** Secure login for Admin.
- **Image Uploads:** Upload event banners.

## Tech Stack

- **Frontend:** React, Vite, React Router, Axios
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, Multer

## Setup Instructions

### Prerequisites

- Node.js installed
- MongoDB installed and running locally

### 1. Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed the database with an Admin user:
   ```bash
   node seeder.js
   ```
   *This creates an admin user: `admin@example.com` / `password123`*
4. Start the server:
   ```bash
   npm run dev
   ```
   The server runs on `http://localhost:5000`.

### 2. Frontend Setup

1. Navigate to the root folder (in a new terminal):
   ```bash
   cd ..
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```
   The frontend runs on `http://localhost:5173`.

## Usage

- **Public Site:** Open `http://localhost:5173/`
- **Admin Login:** Open `http://localhost:5173/admin/login`
- **Credentials:** `admin@example.com` / `password123`

## API Endpoints

- `POST /api/auth/login` - Admin Login
- `GET /api/events` - Get all events
- `POST /api/events` - Create event (Admin only)
- `PUT /api/events/:id` - Update event (Admin only)
- `DELETE /api/events/:id` - Delete event (Admin only)
