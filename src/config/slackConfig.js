module.exports = {
  clientId: process.env.SLACK_CLIENT_ID,
  clientSecret: process.env.SLACK_CLIENT_SECRET,
  redirectUri: process.env.SLACK_REDIRECT_URI,
  scopes: ["chat:write", "channels:history", "chat:write.public"],
  slackOAuthUrl: "https://slack.com/oauth/v2/authorize",
  slackTokenUrl: "https://slack.com/api/oauth.v2.access",
  apiBaseUrl: "https://slack.com/api",
};
