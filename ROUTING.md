# PicFinder - Routing & Server Configuration

## Project Structure

This project uses a multi-page routing system with authentication protection on the main app.

### Pages

- **home.html** - Public landing page (default entry point)
- **login.html** - Login form (authentication required)
- **signup.html** - Sign-up form (authentication required)
- **index.html** - Main app with image search (protected - requires login)

## Routing Configuration

### VS Code Live Server Setup

The project includes configuration files to ensure proper routing:

1. **.vscode/settings.json** - Configures Live Server to open home.html by default
2. **.htaccess** - Sets home.html as the primary index file (Apache servers)
3. **auth.js** - Handles client-side authentication and page protection

### How It Works

#### Initial Load (Live Server)
```
Go Live → home.html (Landing page opens)
```

#### User Navigation Flow
```
home.html (Login button clicked)
  ↓
login.html (User logs in)
  ↓
index.html (Main app - protected)
```

#### Direct Access
```
Direct: index.html → NOT logged in → Redirected to login.html
Direct: index.html → IS logged in → Allowed access
Direct: / or localhost:5500 → Redirects to home.html
```

### Authentication Logic (auth.js)

The `auth.js` file handles:
- User registration & login form processing
- Session management via localStorage
- Page protection for index.html
- Automatic redirection for unauthenticated users

**Key Features:**
- Signup users are auto-logged in and redirected to index.html
- Login users are redirected to index.html
- Unauthenticated users accessing index.html are redirected to login.html
- Root path (/) redirects to home.html (no auth required)

### Landing Page (home.html)

**No authentication checks** - Accessible to all users
- Shows PicFinder features and value proposition
- Login/Sign Up buttons for navigation
- No auth.js loaded (prevents unwanted redirects)

### Login & Signup Pages

**Authentication handlers** - Form validation and user management
- Both pages load auth.js for form handling
- Automatically redirect to index.html on successful login/signup
- Redirect to index.html if user is already logged in

### Main App (index.html)

**Protected page** - Requires authentication
- Loads auth.js for protection checks
- Redirects unauthenticated users to login.html
- Shows user greeting and logout button
- Provides image search functionality

## Testing the Routing

### Test 1: Initial Load
```
1. Press Go Live in VS Code
2. Browser should open with home.html
3. Verify you see the landing page (not login page)
```

### Test 2: Click Login
```
1. On home.html, click "Login" button
2. Should navigate to login.html
3. Enter credentials and submit
4. Should redirect to index.html (main app)
```

### Test 3: Direct Access to index.html
```
1. Go to localhost:5500/index.html
2. If NOT logged in → Redirected to login.html
3. If logged in → Allowed to access index.html
```

### Test 4: Direct Access to Root
```
1. Go to localhost:5500/ (or localhost:5500)
2. Should redirect to home.html
```

### Test 5: Logout
```
1. On index.html, click Logout button
2. Should redirect to login.html
3. localStorage should be cleared
```

## File Descriptions

### Configuration Files

- **.vscode/settings.json** - Workspace settings for Live Server
- **.vscode/launch.json** - Debug configuration (optional)
- **.htaccess** - Server-side routing configuration

### HTML Pages

- **home.html** - Landing page with features and CTA
- **login.html** - Login form
- **signup.html** - Sign-up form
- **index.html** - Main application interface

### Stylesheets

- **style.css** - Main app styles
- **auth.css** - Authentication pages styles (login/signup)
- **landing.css** - Landing page styles

### JavaScript

- **auth.js** - Authentication and page protection logic
- **app.js** - Main app functionality (search, gallery, etc.)
- **landing.js** - Landing page interactions

## Browser Storage

The app uses `localStorage` for session management:

```javascript
// User data stored after login
loggedInUser = {
  name: "User Name",
  email: "user@example.com"
}

// All registered users stored (demo only - use backend in production)
users = [
  { name: "User1", email: "user1@example.com", password: "hash" },
  { name: "User2", email: "user2@example.com", password: "hash" }
]
```

## Notes for Production

⚠️ **Important**: This is a demo authentication system using localStorage. For production:

1. Use a backend server for authentication
2. Never store passwords in localStorage or frontend code
3. Implement proper password hashing (bcrypt, etc.)
4. Use secure sessions/tokens (JWT, etc.)
5. Add HTTPS for secure data transmission
6. Implement proper error handling and validation

## Support

For routing issues, verify:
1. ✓ .vscode/settings.json exists
2. ✓ .htaccess exists (if using Apache)
3. ✓ home.html does NOT load auth.js
4. ✓ auth.js IIFE is checking path.endsWith('index.html')
5. ✓ Browser localStorage is not corrupted (clear if issues persist)
