# PicFinder - Quick Start Guide

## How to Run the Project

### Method 1: VS Code Live Server (Recommended)

1. **Open the project folder in VS Code**
   ```
   Open Folder → PicFinder-master
   ```

2. **Install Live Server Extension (if not already installed)**
   - Open Extensions (Ctrl+Shift+X)
   - Search "Live Server"
   - Install "Live Server" by Ritwick Dey

3. **Start Live Server**
   - Right-click on any HTML file → "Open with Live Server"
   - OR click "Go Live" in the bottom-right corner
   - Browser will open to http://localhost:5500/home.html

4. **You should see the landing page!**

### Method 2: Manual URL Access

If Live Server opens to a different page:

1. Run Live Server (as above)
2. Manually navigate to: `http://localhost:5500/home.html`
3. This will always load the landing page

## Project Routing Map

```
START HERE (home.html)
│
├─→ Click "Login" → login.html
│   └─→ Valid Login → index.html (Main App)
│
├─→ Click "Sign Up" → signup.html
│   └─→ Create Account → index.html (Main App)
│
└─→ Direct URL: localhost:5500/index.html
    ├─→ If NOT logged in → login.html
    └─→ If logged in → index.html (Allowed)
```

## Testing the Routing

### ✅ Test 1: Initial Load
- [ ] Click "Go Live"
- [ ] Verify home.html loads (landing page with hero, features, categories)
- [ ] **NOT login.html or signup.html**

### ✅ Test 2: Navigation - Login Flow
- [ ] On home.html, click "Login" button
- [ ] Verify you're on login.html
- [ ] Enter test credentials:
  - Email: `test@example.com`
  - Password: `password123`
- [ ] Click "Login"
- [ ] Verify redirected to index.html (you see navbar with username and logout button)

### ✅ Test 3: Navigation - Sign Up Flow
- [ ] On home.html, click "Sign Up Free" button
- [ ] Verify you're on signup.html
- [ ] Fill in form:
  - Name: `Test User`
  - Email: `newuser@example.com`
  - Password: `password123`
  - Confirm: `password123`
- [ ] Click "Sign Up"
- [ ] Verify auto-logged in and redirected to index.html

### ✅ Test 4: Direct Access (Logged Out)
- [ ] Press Logout button on index.html
- [ ] Manually navigate to: `http://localhost:5500/index.html`
- [ ] Verify redirected to login.html (NOT allowed without login)

### ✅ Test 5: Direct Access (Logged In)
- [ ] Complete login/signup (Test 2 or 3)
- [ ] Manually navigate to: `http://localhost:5500/index.html`
- [ ] Verify you stay/redirect to index.html (allowed because logged in)

### ✅ Test 6: Root Access
- [ ] Navigate to: `http://localhost:5500/`
- [ ] Verify redirected to home.html (landing page)

## Troubleshooting

### Issue: Live Server opens wrong page (login.html or index.html)

**Solution 1: Check .vscode/settings.json**
- Verify `.vscode/settings.json` exists
- Check that `"liveServer.settings.default": "home.html"` is set
- Reload VS Code (Ctrl+Shift+P → Reload Window)

**Solution 2: Clear browser cache**
- Press Ctrl+Shift+Delete to open cache settings
- Clear all browsing data
- Restart Live Server

**Solution 3: Manual navigation**
- Start Live Server
- Manually type in address bar: `http://localhost:5500/home.html`

### Issue: Clicking buttons doesn't navigate

**Solution 1: Check landing.js is loaded**
- Open DevTools (F12)
- Check Console tab for errors
- Verify landing.js is being executed

**Solution 2: Check onclick handlers**
- Right-click button → Inspect
- Verify `onclick="navigateTo('login.html')"` is present

### Issue: Login not working

**Solution 1: Check auth.js is loaded on login.html**
- Open DevTools (F12)
- Check Console tab for errors
- Verify auth.js script tag in login.html

**Solution 2: Test credentials**
- First sign up a new account (Test 3)
- Then try logging in with those credentials

**Solution 3: Check browser storage**
- Open DevTools (F12)
- Go to Application tab → Local Storage
- Verify `users` array is saved
- Verify `loggedInUser` is set after login

### Issue: Logout not working

**Solution 1: Check logoutBtn in index.html**
- Open DevTools (F12) → Elements tab
- Search for `logoutBtn`
- Verify button element exists

**Solution 2: Clear localStorage manually**
- Open DevTools (F12)
- Application tab → Local Storage → Clear All
- Refresh page

## Demo Credentials

You can use these to test login:

**Test Account (auto-created on first signup):**
```
Email: test@example.com
Password: password123
```

**Create New Account:**
- Use Sign Up form
- Fill in any name, email, and password (min 6 characters)
- Account is instantly created and you're logged in

## Features After Login (index.html)

✓ Search bar with API selector (Pexels/Unsplash)
✓ Browse by categories (Nature, Animals, Technology, etc.)
✓ View image gallery in Pinterest-style layout
✓ Click images to preview in lightbox
✓ Download button to save images
✓ Load more images button
✓ User greeting with logout button

## Files Overview

| File | Purpose | Auth Required |
|------|---------|--------------|
| home.html | Landing page with features | ❌ No |
| login.html | Login form | ❌ No |
| signup.html | Sign up form | ❌ No |
| index.html | Main app with search & gallery | ✅ Yes |
| auth.js | Authentication & page protection | — |
| app.js | Search & gallery functionality | — |
| landing.js | Landing page interactions | — |

## Tips

💡 **Keyboard Shortcuts in VS Code**
- `Ctrl+Shift+P` → Command Palette
- `Ctrl+\`` → Toggle Terminal
- `F12` → Open DevTools
- `Ctrl+K Ctrl+0` → Fold all code

💡 **Live Server Shortcuts**
- Right-click file → "Open with Live Server"
- Click "Go Live" bottom-right
- Click "Go Offline" to stop server

💡 **Browser DevTools (F12)**
- **Console** → Check for errors
- **Application** → View localStorage
- **Network** → Check API calls
- **Elements** → Inspect HTML elements

## Need Help?

1. Check ROUTING.md for detailed technical documentation
2. Review the Configuration Files section above
3. Check browser console for error messages (F12)
4. Verify all files exist in the project folder
5. Try clearing browser cache and restarting Live Server
