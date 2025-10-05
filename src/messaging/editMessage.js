const axios = require("axios");
const { apiBaseUrl } = require("../config/slackConfig");

/**
 * Edit a message in a channel identified by timestamp (ts)
 */
async function editMessage(channel, ts, newText, token) {
  const res = await axios.post(
    `${apiBaseUrl}/chat.update`,
    {
      channel,
      ts,
      text: newText,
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

module.exports = { editMessage };
