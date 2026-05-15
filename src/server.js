require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const { errorHandler } = require('./middlewares/errorHandler');

// Routes
const authRoutes = require('./routes/authRoutes');
const hubRoutes = require('./routes/hubRoutes');
const routeRoutes = require('./routes/routeRoutes');
const optimizationRoutes = require('./routes/optimizationRoutes');

const app = express();

// Connect to MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
const path = require('path');
app.use(express.static(path.join(__dirname, '../public')));

// Define Routes
app.use('/api/auth', authRoutes);
app.use('/api/hubs', hubRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/optimization', optimizationRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('Logistics Optimization API is running');
});

// Centralized Error Handling Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
