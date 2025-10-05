const axios = require("axios");
const { apiBaseUrl } = require("../config/slackConfig");

async function sendMessage(channel, text, token) {
  const res = await axios.post(
    `${apiBaseUrl}/chat.postMessage`,
    { channel, text },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
}

async function scheduleMessage(channel, text, postAt, token) {
  // postAt is UNIX timestamp in seconds in the future
  const res = await axios.post(
    `${apiBaseUrl}/chat.scheduleMessage`,
    {
      channel,
      text,
      post_at: postAt,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );
  return res.data;
}

module.exports = { sendMessage, scheduleMessage };
