require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const userRoutes = require('./app/routes/userRoutes');
const customerRoutes = require('./app/routes/customerRoutes');
const caseRoutes = require('./app/routes/caseRoutes');

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/cases', caseRoutes);

// Global error handler (simple)
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
