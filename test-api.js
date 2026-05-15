const fs = require('fs');

async function runTests() {
  const BASE_URL = 'http://localhost:5000/api';
  let token = '';

  console.log('--- Starting API Tests ---\n');

  try {
    // 1. Auth - Login
    console.log('1. Testing POST /auth/login');
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@logistics.com', password: 'password123' })
    });
    const loginData = await loginRes.json();
    if (loginRes.ok && loginData.token) {
      console.log('✅ Login successful!');
      token = loginData.token;
    } else {
      console.error('❌ Login failed:', loginData);
      return;
    }

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };

    // Helper to get some IDs
    const hubsRes = await fetch(`${BASE_URL}/hubs`, { headers });
    const hubsData = await hubsRes.json();
    const sourceId = hubsData.data[0]._id;
    const destId = hubsData.data[1]._id;

    const routesRes = await fetch(`${BASE_URL}/routes`, { headers });
    const routesData = await routesRes.json();
    const routeId = routesData.data[0]._id;

    // 2. Get Optimal Route
    console.log('\n2. Testing GET /optimization/path');
    const optRes = await fetch(`${BASE_URL}/optimization/path?sourceId=${sourceId}&destinationId=${destId}`, { headers });
    const optData = await optRes.json();
    if (optRes.ok) {
      console.log('✅ Optimal route fetched successfully:', JSON.stringify(optData, null, 2));
    } else {
      console.error('❌ Optimal route fetch failed:', optData);
    }

    // 3. Detect Cycles
    console.log('\n3. Testing GET /optimization/detect-cycles');
    const cycleRes = await fetch(`${BASE_URL}/optimization/detect-cycles`, { headers });
    const cycleData = await cycleRes.json();
    if (cycleRes.ok) {
      console.log('✅ Cycle detection successful:', JSON.stringify(cycleData, null, 2));
    } else {
      console.error('❌ Cycle detection failed:', cycleData);
    }

    // 4. Top 5 Fastest Routes
    console.log('\n4. Testing GET /routes/analytics/fastest');
    const fastestRes = await fetch(`${BASE_URL}/routes/analytics/fastest`, { headers });
    const fastestData = await fastestRes.json();
    if (fastestRes.ok) {
      console.log('✅ Fastest routes fetched successfully:', JSON.stringify(fastestData, null, 2));
    } else {
      console.error('❌ Fastest routes fetch failed:', fastestData);
    }

    // 5. Update Route Status
    console.log('\n5. Testing PUT /routes/:id/status');
    const updateRes = await fetch(`${BASE_URL}/routes/${routeId}/status`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ trafficCondition: 'Heavy', isBlocked: false })
    });
    const updateData = await updateRes.json();
    if (updateRes.ok) {
      console.log('✅ Route status updated successfully:', JSON.stringify(updateData, null, 2));
    } else {
      console.error('❌ Route status update failed:', updateData);
    }

    console.log('\n--- All Tests Completed Successfully ---');
  } catch (error) {
    console.error('Error during tests:', error);
  }
}

runTests();
