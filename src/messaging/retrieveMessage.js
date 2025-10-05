const axios = require("axios");
const { apiBaseUrl } = require("../config/slackConfig");

/**
 * Retrieve messages from channel with optional latest timestamp to get specific messages.
 * Slack messages are identified by ts (timestamp string).
 */
async function getMessages(
  channel,
  token,
  latest = null,
  inclusive = false,
  limit = 20
) {
  const params = { channel, limit };
  if (latest) {
    params.latest = latest;
    params.inclusive = inclusive ? 1 : 0;
  }
  const res = await axios.get(`${apiBaseUrl}/conversations.history`, {
    headers: { Authorization: `Bearer ${token}` },
    params,
  });
  return res.data;
}

module.exports = { getMessages };
