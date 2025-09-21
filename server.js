const express = require('express');
const path = require('path');
const compression = require('compression');
const helmet = require('helmet');
const morgan = require('morgan');
const http = require('http');
const net = require('net');

const app = express();
const PORT = process.env.PORT || 3000;
const MAX_ATTEMPTS = 10; // Maximum number of port attempts

// Middleware
app.use(helmet()); // Security headers
app.use(compression()); // Gzip compression
app.use(morgan('dev')); // Logging
app.use(express.static(path.join(__dirname, 'public')));

// Serve static files from root directory
app.use(express.static(__dirname));

// Routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// Function to check if a port is available
const isPortAvailable = (port) => {
  return new Promise((resolve) => {
    const server = net.createServer()
      .once('error', () => resolve(false))
      .once('listening', () => {
        server.close();
        resolve(true);
      })
      .listen(port, '0.0.0.0');
  });
};

// Function to find an available port
const findAvailablePort = async (startPort, maxAttempts = MAX_ATTEMPTS) => {
  let currentPort = startPort;
  let attempts = 0;
  
  while (attempts < maxAttempts) {
    const available = await isPortAvailable(currentPort);
    if (available) {
      return currentPort;
    }
    console.log(`Port ${currentPort} is in use, trying port ${currentPort + 1}...`);
    currentPort++;
    attempts++;
  }
  
  throw new Error(`Could not find an available port after ${maxAttempts} attempts`);
};

// Create HTTP server and start it
const startServer = async () => {
  try {
    const port = await findAvailablePort(PORT);
    const server = http.createServer(app);
    
    server.listen(port, '0.0.0.0', () => {
      console.log(`\n🚀 Server is running on http://localhost:${port}`);
      console.log(`Press Ctrl+C to stop the server\n`);
    });
    
    // Handle server errors
    server.on('error', (err) => {
      console.error('Server error:', err);
      process.exit(1);
    });
    
    // Handle process termination
    process.on('SIGINT', () => {
      console.log('\nShutting down server...');
      server.close(() => {
        console.log('Server has been stopped');
        process.exit(0);
      });
    });
    
    return server;
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();
