# Client Art Gallery - Backend API

This is the backend API for the Client Art Gallery admin system, built with Node.js and Express.

## Features

- **Authentication**: JWT-based admin authentication
- **Artwork Management**: CRUD operations for artworks
- **Artist Management**: CRUD operations for artists
- **File Upload**: Image upload support for artworks and artist profiles
- **Dashboard Statistics**: Admin dashboard with analytics
- **RESTful API**: Clean and consistent API endpoints

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
# Copy config.env.example to config.env and update values
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

3. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout (client-side)

### Artworks
- `GET /api/artworks` - Get all artworks (public)
- `GET /api/artworks/:id` - Get single artwork (public)
- `POST /api/artworks` - Create artwork (admin only)
- `PUT /api/artworks/:id` - Update artwork (admin only)
- `DELETE /api/artworks/:id` - Delete artwork (admin only)

### Artists
- `GET /api/artists` - Get all artists (public)
- `GET /api/artists/:id` - Get single artist (public)
- `POST /api/artists` - Create artist (admin only)
- `PUT /api/artists/:id` - Update artist (admin only)
- `DELETE /api/artists/:id` - Delete artist (admin only)

### Admin Dashboard
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/activity` - Get recent activity
- `GET /api/admin/monthly-stats` - Get monthly statistics
- `GET /api/admin/quick-stats` - Get quick statistics

## Authentication

All admin endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## File Upload

The API supports image uploads for artworks and artist profiles:
- Supported formats: JPEG, JPG, PNG, GIF, WebP
- Maximum file size: 5MB
- Files are stored in the `uploads/` directory

## Default Admin Credentials

- Username: `admin`
- Password: `password`

**Note**: Change these credentials in production!

## Error Handling

The API returns consistent error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Development

- The server runs on port 5000 by default
- CORS is configured to allow requests from `http://localhost:3000`
- Nodemon is used for development with auto-restart

## Production Considerations

1. Use a proper database (PostgreSQL, MongoDB, etc.)
2. Implement proper password hashing
3. Use environment variables for sensitive data
4. Add rate limiting
5. Implement proper logging
6. Add input validation
7. Set up proper CORS configuration
8. Use HTTPS in production 