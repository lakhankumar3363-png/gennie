// 1. Import the necessary tools using modern ES module syntax
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// 2. Set up __dirname (required when using ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Allow your server to understand JSON data
app.use(express.json());

// ==========================================
// 3. PUT YOUR BACKEND / API ROUTES HERE
// ==========================================




// ==========================================
// 4. RENDER DEPLOYMENT SETUP
// ==========================================
// This tells your server to host the files built by Vite
app.use(express.static(path.join(__dirname, 'dist')));

// This acts as a safety net so React Router works correctly on Render
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// 5. Start the server using Render's assigned port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running successfully on port ${PORT}`);
});
