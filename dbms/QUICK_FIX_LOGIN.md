# Quick Fix for Login Page

## Step 1: Check Server is Running
```powershell
# Check if server is running
Get-Process node -ErrorAction SilentlyContinue

# If not running, start it:
cmd /c npm start
```

## Step 2: Open Browser Console
1. Open http://localhost:3000
2. Press F12 to open Developer Tools
3. Go to Console tab
4. Try to login
5. Check for any error messages

## Step 3: Test Login Directly
Open browser console and run:
```javascript
fetch('http://localhost:3000/api/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({contact: '9876543210', password: 'password123'})
})
.then(r => r.json())
.then(data => console.log('Login result:', data))
.catch(err => console.error('Error:', err))
```

## Step 4: Common Issues

### Issue: "Network error"
**Fix:** Server is not running. Start it with `cmd /c npm start`

### Issue: "User not found"
**Fix:** 
1. Check database has users: Run `cmd /c node test-connection.js`
2. Verify contact number: Use `9876543210`

### Issue: "Invalid password"
**Fix:** Run `cmd /c node setup-user-passwords.js` to set passwords

### Issue: Form doesn't submit
**Fix:** 
1. Check browser console for JavaScript errors
2. Verify auth.js is loaded (check Network tab)
3. Refresh the page

## Step 5: Debug Page
Open http://localhost:3000/debug-login.html for interactive testing

## Test Credentials
- Contact: `9876543210`
- Password: `password123`


