// const express = require('express');
// const router = express.Router();
// const User = require('../model/User');

// router.post('/add', async (req, res) => {
//   try {
//     const { email, location } = req.body;
//     const user = new User({ email, location });
//     await user.save();
//     res.status(201).json({ message: 'User added successfully' });
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to add user' });
//   }
// });

// module.exports = router;
