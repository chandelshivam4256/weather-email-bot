require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const userRoutes = require('./routes/userRoutes');
const runDailyJob = require('./scheduler/dailyJob');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('Mongo error:', err));

// Routes
// app.use('/api/user', userRoutes);

// Render EJS page at root
app.get('/', (req, res) => {
  res.render('addUser', { message: null });
});

app.post('/add-user', async (req, res) => {
  const { email, location } = req.body;
  try {
    const User = require('./model/User');
    await User.create({ email, location });
    res.render('success', { message: 'null' });
    // console.log({User});
  } catch (err) {
    res.render('addUser', { message: 'Failed to add user!' });
  }
});

// Start daily cron
runDailyJob();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
