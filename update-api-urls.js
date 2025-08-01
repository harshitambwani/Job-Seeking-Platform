const fs = require('fs');
const path = require('path');

// Configuration
const OLD_API_URL = 'http://localhost:4000';
const NEW_API_URL = 'https://your-backend-url.onrender.com'; // Replace with your actual backend URL

// Directories to search
const FRONTEND_DIR = './frontend/src';

// File extensions to process
const EXTENSIONS = ['.js', '.jsx', '.ts', '.tsx'];

function updateApiUrls(directory) {
  const files = fs.readdirSync(directory);
  
  files.forEach(file => {
    const filePath = path.join(directory, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      updateApiUrls(filePath);
    } else if (EXTENSIONS.includes(path.extname(file))) {
      let content = fs.readFileSync(filePath, 'utf8');
      const originalContent = content;
      
      // Replace API URLs
      content = content.replace(new RegExp(OLD_API_URL, 'g'), NEW_API_URL);
      
      if (content !== originalContent) {
        fs.writeFileSync(filePath, content);
        console.log(`✅ Updated: ${filePath}`);
      }
    }
  });
}

console.log('🔄 Updating API URLs...');
console.log(`From: ${OLD_API_URL}`);
console.log(`To: ${NEW_API_URL}`);
console.log('');

try {
  updateApiUrls(FRONTEND_DIR);
  console.log('');
  console.log('✅ API URLs updated successfully!');
  console.log('');
  console.log('📝 Next steps:');
  console.log('1. Update NEW_API_URL in this script with your actual backend URL');
  console.log('2. Run this script again');
  console.log('3. Deploy your frontend');
} catch (error) {
  console.error('❌ Error updating API URLs:', error.message);
} 