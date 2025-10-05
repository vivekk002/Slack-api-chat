// Helper to get UNIX timestamp in seconds for scheduling
function getUnixTimestampFromDate(date) {
  return Math.floor(date.getTime() / 1000);
}

module.exports = { getUnixTimestampFromDate };
