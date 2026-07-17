/**
 * Test script for WordPress Fluent Forms Integration
 * Run: node test-wp-forms.mjs
 * 
 * Tests both the contact form and newsletter signup endpoints
 */

// Test contact form submission
async function testContactForm() {
  console.log('\n🧪 Testing Contact Form Submission...');
  console.log('=====================================');
  
  try {
    const response = await fetch('http://localhost:3001/api/wp-forms/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        'contact[name]': 'Test User',
        'contact[email]': 'testuser@example.com',
        'contact[body]': 'This is a test message from the GDY headless integration test script.'
      })
    });

    const data = await response.json();
    console.log(`Status: ${response.status}`);
    console.log(`Success: ${data.success}`);
    console.log(`Message: ${data.message}`);
    console.log(`Full Response:`, JSON.stringify(data, null, 2));
    
    return data.success;
  } catch (err) {
    console.error('❌ Contact form test failed:', err.message);
    return false;
  }
}

// Test newsletter signup
async function testNewsletter() {
  console.log('\n🧪 Testing Newsletter Signup...');
  console.log('=====================================');
  
  try {
    const response = await fetch('http://localhost:3001/api/wp-forms/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'newsletter-test@example.com'
      })
    });

    const data = await response.json();
    console.log(`Status: ${response.status}`);
    console.log(`Success: ${data.success}`);
    console.log(`Message: ${data.message}`);
    console.log(`Full Response:`, JSON.stringify(data, null, 2));
    
    return data.success;
  } catch (err) {
    console.error('❌ Newsletter test failed:', err.message);
    return false;
  }
}

// Run tests
async function runTests() {
  console.log('🚀 WordPress Fluent Forms Integration Tests');
  console.log('Target: http://localhost:3001');
  console.log('WordPress Backend: https://codexcel.wp1.host');
  
  const contactResult = await testContactForm();
  const newsletterResult = await testNewsletter();
  
  console.log('\n=====================================');
  console.log('📊 Test Results:');
  console.log(`   Contact Form:  ${contactResult ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`   Newsletter:    ${newsletterResult ? '✅ PASSED' : '❌ FAILED'}`);
  console.log('=====================================');
}

runTests();
