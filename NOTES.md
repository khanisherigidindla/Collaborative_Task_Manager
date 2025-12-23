to # Notes on Password Visibility Toggle Implementation

## Process Overview
This document outlines the steps taken to implement a password visibility toggle feature in the Collaborative Task Manager login form.

## Task Requirements
- Password field should display dots (hidden characters) by default
- Add an eye icon next to the password field
- Clicking the eye icon should toggle between showing/hiding the password characters

## Implementation Steps

### 1. HTML Structure Changes
- Wrapped the password input in a `div` with class `password-container`
- Changed input type from `text` to `password`
- Added a `span` element with class `eye-icon` containing the eye emoji (👁️)
- Added `onclick="togglePasswordVisibility()"` to the eye icon

### 2. CSS Styling
- Added styles for `.password-container` to position the eye icon absolutely
- Positioned the eye icon to the right of the input field
- Ensured proper padding and cursor styling

### 3. JavaScript Functionality
- Implemented `togglePasswordVisibility()` function
- Function toggles the input type between 'password' and 'text'
- Updates the eye icon emoji between closed eye (👁️) and open eye (👁️‍🗨️) to indicate state

## Files Modified
- `Frontend/index.html`: Updated HTML structure, added CSS, and JavaScript function

## Testing Performed
- Opened the application in browser to verify visual appearance
- Confirmed password field shows dots by default
- Verified eye icon is clickable and toggles visibility

## Potential Issues Identified and Resolved
- **HTML Title Tag**: Initially had invalid nested `<h1>` tag inside `<title>`. Fixed by removing the nested heading.
- **JavaScript Function**: The `togglePasswordVisibility()` function is correctly implemented and should work without errors.
- **CSS Styling**: All styles are properly defined and should render correctly.
- No syntax errors detected in HTML, CSS, or JavaScript.

- Ensure the application is running in a modern browser that supports ES6 features

## Server Deployment Process
### Prerequisites
- GitHub account
- Vercel account (free tier available)
- MySQL database (online service like PlanetScale, Railway, or AWS RDS)

### Step 1: Prepare Backend for Deployment
1. **Create Vercel Configuration**: Added `vercel.json` for proper deployment configuration
2. **Environment Variables**: Set up the following in Vercel:
   - `DB_HOST`: Your MySQL database host
   - `DB_USER`: Database username
   - `DB_PASS`: Database password
   - `DB_NAME`: Database name
   - `JWT_SECRET`: Secret key for JWT tokens
   - `MANAGER_EMAIL`: Manager login email
   - `MANAGER_NAME`: Manager display name

### Step 2: Database Setup
1. Create a MySQL database on a cloud service (PlanetScale, Railway, etc.)
2. Note down the connection details
3. The app will automatically create tables on first run

1. Push backend code to GitHub repository
2. Connect GitHub repo to Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy the application

### Step 4: Update Frontend
1. Update API base URL in frontend code to point to deployed backend
2. Deploy frontend separately (can also be done on Vercel)

### Alternative Deployment Options
- **Railway**: Full-stack deployment with built-in database
- **Render**: Free tier available for Node.js apps
- **Heroku**: Traditional but has free tier limitations
