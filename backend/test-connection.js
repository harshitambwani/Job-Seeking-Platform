import axios from 'axios';

const testBackend = async () => {
  try {
    console.log('Testing backend connection...');
    
    const startTime = Date.now();
    const response = await axios.get('http://localhost:4000/api/v1/test');
    const endTime = Date.now();
    
    console.log('Backend response:', response.data);
    console.log(`Response time: ${endTime - startTime}ms`);
    
    if (response.status === 200) {
      console.log('✅ Backend is working properly!');
    }
  } catch (error) {
    console.error('❌ Backend test failed:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('Make sure the backend server is running on port 4000');
    }
  }
};

testBackend(); 