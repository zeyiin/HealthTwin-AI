const express = require('express');
const path = require('path');
const http = require('http');

const app = express();
const port = process.env.PORT || 5000; // Using a different port

// Serve static files from the current directory
app.use(express.static(__dirname));

// Handle all other routes by serving index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Create server
const server = http.createServer(app);

// Start server
server.listen(port, '0.0.0.0', () => {
  console.log(`\n✅ Server is running on http://localhost:${port}`);
  console.log(`Press Ctrl+C to stop the server\n`);
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`\n❌ Port ${port} is already in use.`);
    console.log('Please close other servers or use a different port.');
    console.log('You can specify a port by setting the PORT environment variable.');
    console.log('Example: `set PORT=5001 && npm start`\n');
  } else {
    console.error('Server error:', error);
  }
  process.exit(1);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  server.close(() => {
    console.log('✅ Server has been stopped');
    process.exit(0);
  });
});
