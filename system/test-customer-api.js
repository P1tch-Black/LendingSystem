// Quick test script to verify customer API endpoints
const baseUrl = 'http://localhost:3000';

async function testCustomerAPI() {
  console.log('Testing Customer API...\n');

  try {
    // Test GET /api/customers
    console.log('1. Fetching customers...');
    const response = await fetch(`${baseUrl}/api/customers`);
    const data = await response.json();
    
    console.log('Response status:', response.status);
    console.log('Response data:', JSON.stringify(data, null, 2));

    if (data.customers && data.customers.length > 0) {
      console.log('\nCustomer name display test:');
      data.customers.forEach(customer => {
        console.log(`Customer: ${customer.firstName} ${customer.lastName}`);
        console.log(`Full name check: ${customer.firstName || 'MISSING'} ${customer.lastName || 'MISSING'}`);
      });
    } else {
      console.log('No customers found, creating a test customer...');
      
      // Test POST /api/customers
      const createResponse = await fetch(`${baseUrl}/api/customers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          phone: '555-0123',
          address: '123 Main St'
        })
      });

      const createData = await createResponse.json();
      console.log('\nCreate response:', JSON.stringify(createData, null, 2));
    }

  } catch (error) {
    console.error('Test failed:', error);
  }
}

// Only run if this is the main module
if (typeof window === 'undefined') {
  testCustomerAPI();
}