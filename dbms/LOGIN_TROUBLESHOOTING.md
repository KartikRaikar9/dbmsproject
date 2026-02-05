# Login Page Troubleshooting Guide

## Common Issues and Solutions

### Issue 1: Server Not Running
**Symptoms:** Login form doesn't respond, network errors in console
**Solution:**
```powershell
cmd /c npm start
```
Check if server is running on http://localhost:3000

### Issue 2: CORS Errors
**Symptoms:** Browser console shows CORS errors
**Solution:** Server already has CORS enabled, but check if port is correct

### Issue 3: Database Connection
**Symptoms:** "User not found" or database errors
**Solution:**
- Check .env file has correct credentials
- Verify MySQL is running
- Test connection: `cmd /c node test-connection.js`

### Issue 4: Password Not Set
**Symptoms:** "Invalid password" even with correct password
**Solution:**
- Run: `cmd /c node setup-user-passwords.js`
- This sets password "password123" for all users

### Issue 5: Form Not Submitting
**Symptoms:** Clicking login does nothing
**Solution:**
- Check browser console for JavaScript errors
- Verify auth.js is loaded: Check Network tab
- Check if form event listener is attached

## Testing Steps

1. **Open Browser Console (F12)**
   - Look for any JavaScript errors
   - Check Network tab for API calls

2. **Test Server Connection**
   - Open: http://localhost:3000/debug-login.html
   - Click "Test Server" button

3. **Test Login API Directly**
   - Use debug-login.html
   - Or test in browser console:
   ```javascript
   fetch('http://localhost:3000/api/login', {
       method: 'POST',
       headers: {'Content-Type': 'application/json'},
       body: JSON.stringify({contact: '9876543210', password: 'password123'})
   }).then(r => r.json()).then(console.log)
   ```

4. **Check Database**
   - Verify users exist: `SELECT * FROM user_details;`
   - Verify passwords set: `SELECT UserID, Name, Contact, Password_Hash IS NOT NULL as has_password FROM user_details;`

## Quick Fixes

### If login form doesn't submit:
1. Check browser console for errors
2. Verify auth.js is loaded
3. Try refreshing the page

### If "User not found":
1. Check database has users
2. Verify contact number is correct (9876543210)
3. Check table name is `user_details` (lowercase)

### If "Invalid password":
1. Run password setup: `cmd /c node setup-user-passwords.js`
2. Try login with: contact `9876543210`, password `password123`

### If server errors:
1. Check server console for error messages
2. Verify database connection
3. Check .env file configuration

## Test Credentials

- **Contact:** 9876543210
- **Password:** password123

## Debug Tools

1. **debug-login.html** - Test page for debugging
2. **test-connection.js** - Test database connection
3. **setup-user-passwords.js** - Set user passwords


