# API Integration Guide

This document explains how the authentication system integrates with your backend API.

## API Endpoints

The app expects the following endpoints to be available:

### 1. Registration Endpoint
- **URL**: `POST /api/auth/register`
- **Request Body**:
  ```json
  {
    "name": "string",
    "username": "string", 
    "email": "string",
    "phoneNumber": "string",
    "password": "string"
  }
  ```
- **Expected Response**:
  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "user": {
      "id": "string",
      "name": "string",
      "email": "string",
      "username": "string",
      "phoneNumber": "string"
    },
    "token": "jwt_access_token_here",
    "refreshToken": "jwt_refresh_token_here"
  }
  ```

### 2. Login Endpoint
- **URL**: `POST /api/auth/login`
- **Request Body**:
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Expected Response**:
  ```json
  {
    "success": true,
    "message": "Login successful",
    "user": {
      "id": "string",
      "name": "string",
      "email": "string",
      "username": "string",
      "phoneNumber": "string"
    },
    "token": "jwt_access_token_here",
    "refreshToken": "jwt_refresh_token_here"
  }
  ```

### 3. Token Refresh Endpoint
- **URL**: `POST /api/auth/refresh`
- **Request Body**:
  ```json
  {
    "refreshToken": "jwt_refresh_token_here"
  }
  ```
- **Expected Response**:
  ```json
  {
    "success": true,
    "message": "Token refreshed successfully",
    "token": "new_jwt_access_token_here",
    "refreshToken": "new_jwt_refresh_token_here"
  }
  ```

### 4. User Search Endpoint
- **URL**: `GET /api/users/search?query={searchTerm}`
- **Query Parameters**:
  - `query` (string): The search term to look for users
- **Example**: `GET /api/users/search?query=john`
- **Expected Response**:
  ```json
  {
    "success": true,
    "message": "Search completed",
    "users": [
      {
        "id": "string",
        "name": "string",
        "username": "string",
        "email": "string",
        "phoneNumber": "string",
        "avatar": "string",
        "steps": 0
      }
    ],
    "count": 0
  }
  ```

## Configuration

### API Base URL
Update the API base URL in `config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'http://your-api-domain.com', // Change this to your API URL
  // ... rest of config
};
```

### Environment Variables
You can also set the API URL using environment variables:

```bash
# In your .env file
EXPO_PUBLIC_API_URL=http://your-api-domain.com
```

## Error Handling

The app handles the following error scenarios:

1. **Network Errors**: Connection timeouts, network unavailable
2. **HTTP Errors**: 400, 401, 403, 404, 500, etc.
3. **Validation Errors**: Server-side validation failures

Error messages from the server are displayed to the user via Alert dialogs.

## Testing

To test the integration:

1. **Start your backend server** on the configured port
2. **Run the app**: `npm start` or `expo start`
3. **Test Registration**: Fill out the registration form
4. **Test Login**: Use the registered credentials to login
5. **Test Logout**: Use the logout button in the account screen

## Backend Requirements

Your backend should:

1. **Handle CORS** for mobile app requests
2. **Validate input data** (email format, password strength, etc.)
3. **Hash passwords** before storing in database
4. **Return consistent JSON responses** as shown above
5. **Handle duplicate email/username** scenarios
6. **Implement proper error handling** with meaningful messages
7. **JWT Token Management**:
   - Issue JWT access tokens (short-lived, e.g., 15 minutes)
   - Issue JWT refresh tokens (long-lived, e.g., 7 days)
   - Validate JWT tokens on protected endpoints
   - Implement token refresh endpoint
   - Handle token expiration (401 responses)
8. **Authentication Headers**:
   - Accept `Authorization: Bearer <token>` header
   - Return 401 for invalid/expired tokens
   - Support token refresh for expired access tokens

## Security Considerations

- Passwords are sent in plain text over HTTPS (ensure your API uses HTTPS in production)
- Consider implementing JWT tokens for session management
- Add rate limiting to prevent brute force attacks
- Implement proper input sanitization and validation
