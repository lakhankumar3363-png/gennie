// 1. Import the necessary tools
const express = require('express');
const path = require('path');
const app = express();

// Allow your server to understand JSON data
app.use(express.json());

// ==========================================
// 2. PUT YOUR BACKEND / API ROUTES HERE
// (If you don't have any custom backend code yet, 
// you can just leave this space blank!)
//
// Example: 
// app.get('/api/hello', (req, res) => { 
//   res.json({ message: 'Hello from the backend!' }); 
// });
// ==========================================



// ==========================================
// 3. RENDER DEPLOYMENT SETUP (Leave this as-is)
// ==========================================
// This tells your server to host the files built by Vite
app.use(express.static(path.join(__dirname, 'dist')));

// This acts as a safety net so React Router works correctly on Render
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// 4. Start the server using Render's assigned port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running successfully on port ${PORT}`);
});
