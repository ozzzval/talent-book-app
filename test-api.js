const fetch = require('node-fetch'); // You might need to install this or use built-in fetch if node version is new enough

async function testApi() {
    try {
        const response = await fetch('http://localhost:3000/api/profiles', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: "API Test Mariachi",
                serviceType: "Músico",
                location: "Jalisco",
                description: "Test from script",
                imageUrl: "https://example.com/image.jpg",
                price: 1000,
                phoneNumber: "5555555555",
                email: "api@test.com",
                password: "password",
                tags: ["Test"]
            })
        });

        const data = await response.json();
        console.log("Status:", response.status);
        console.log("Response:", data);
    } catch (error) {
        console.error("Error:", error);
    }
}

testApi();
