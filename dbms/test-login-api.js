// Test Login API
const fetch = require('node-fetch');

async function testLogin() {
    console.log('Testing Login API...\n');
    
    const testData = {
        contact: '9876543210',
        password: 'password123'
    };

    try {
        const response = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(testData)
        });

        const data = await response.json();
        
        console.log('Status:', response.status);
        console.log('Response:', JSON.stringify(data, null, 2));
        
        if (response.ok) {
            console.log('\n✅ Login API is working!');
        } else {
            console.log('\n❌ Login failed:', data.error);
        }
    } catch (error) {
        console.error('\n❌ Connection error:', error.message);
        console.log('Make sure the server is running: cmd /c npm start');
    }
}

testLogin();


