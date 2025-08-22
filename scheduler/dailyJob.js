const cron = require('node-cron');
const User = require('../model/User');
const getWeather = require('../services/weatherService');
const getSong = require('../services/songService');
const sendEmail = require('../services/emailService'); // will use Brevo

const runDailyJob = () => {
  // Runs every day at 10:02 AM
  cron.schedule('51 10 * * *', async () => {
    console.log("Daily weather job started...");

    try {
      const users = await User.find();
      for (const user of users) {
        // console.log(user);
        try {
          const weather = await getWeather(user.location);
          const song = await getSong(weather.description); // ensure async if needed

          const emailHtml = `
            <h2>Good morning, friend!</h2>
            <p>Today's weather in <b>${user.location}</b> is <b>${weather.description}</b> with <b>${weather.temp}°C</b>.</p>
            <p>Here's a song for your mood: <a href="${song}" target="_blank">Click here 🎶</a></p>
            <p>Have a great day! 🌞</p>
          `;

          await sendEmail(user.email, 'Your Daily Weather & Song 🎶', emailHtml);
          console.log(`✅ Email sent to ${user.email}`);
        } catch (err) {
          console.error(`❌ Failed for ${user.email}:`, err.message);
        }
      }

    } catch (err) {
      console.error("Daily job failed:", err.message);
    }
  });
};

module.exports = runDailyJob;
