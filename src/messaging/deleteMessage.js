const axios = require("axios");
const { apiBaseUrl } = require("../config/slackConfig");

/**
 * Delete a message from a channel by timestamp ts
 */
async function deleteMessage(channel, ts, token) {
  const res = await axios.post(
    `${apiBaseUrl}/chat.delete`,
    {
      channel,
      ts,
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

module.exports = { deleteMessage };
