const songs = {
  Clear: "https://open.spotify.com/track/clear-day",
  Rain: "https://open.spotify.com/track/rainy-mood",
  Clouds: "https://open.spotify.com/track/cloudy-skies",
  Snow: "https://open.spotify.com/track/snowy-love",
  Default: "https://open.spotify.com/track/morning-vibes"
};

const getSong = (weather) => {
  return songs[weather] || songs.Default;
};

module.exports = getSong;
