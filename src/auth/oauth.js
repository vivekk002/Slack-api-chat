const axios = require("axios");
const qs = require("querystring");
const {
  clientId,
  clientSecret,
  redirectUri,
  scopes,
  slackOAuthUrl,
  slackTokenUrl,
} = require("../config/slackConfig");
const { storeToken } = require("./tokenStorage");

function getAuthorizationUrl() {
  return `${slackOAuthUrl}?client_id=${clientId}&scope=${scopes.join(
    ","
  )}&redirect_uri=${redirectUri}`;
}

async function handleOAuthCallback(code, userId) {
  try {
    const response = await axios.post(
      slackTokenUrl,
      qs.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: redirectUri,
      }),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    if (response.data.ok) {
      const accessToken = response.data.access_token;
      storeToken(userId, accessToken);
      return accessToken;
    } else {
      throw new Error("OAuth failed: " + response.data.error);
    }
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getAuthorizationUrl,
  handleOAuthCallback,
};
