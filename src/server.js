require("dotenv").config();
const express = require("express");
const { getAuthorizationUrl, handleOAuthCallback } = require("./auth/oauth");
const { getToken } = require("./auth/tokenStorage");
const { sendMessage, scheduleMessage } = require("./messaging/sendMessage");
const { getMessages } = require("./messaging/retrieveMessage");
const { editMessage } = require("./messaging/editMessage");
const { deleteMessage } = require("./messaging/deleteMessage");
const { getUnixTimestampFromDate } = require("./utils");

const app = express();
app.use(express.json());

// Simulated user id for demo purposes (multi-user systems should identify real users)
const demoUserId = "user123";

// OAuth login redirect
app.get("/auth/slack", (req, res) => {
  const url = getAuthorizationUrl();
  res.redirect(url);
});

// OAuth callback handler
app.get("/auth/slack/callback", async (req, res) => {
  const { code, state } = req.query;
  if (!code) {
    return res.status(400).send("Missing code");
  }
  try {
    await handleOAuthCallback(code, demoUserId);
    res.send(
      "OAuth authentication succeeded. You can now use the Slack API endpoints."
    );
  } catch (error) {
    res.status(500).send("OAuth error: " + error.message);
  }
});

// Send a message immediately
app.post("/message/send", async (req, res) => {
  const token = getToken(demoUserId);
  if (!token)
    return res.status(401).send("Unauthorized, please authenticate first.");

  const { channel, text } = req.body;
  if (!channel || !text)
    return res.status(400).send("channel and text required.");

  try {
    const response = await sendMessage(channel, text, token);
    res.json(response);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Schedule a message for future
app.post("/message/schedule", async (req, res) => {
  const token = getToken(demoUserId);
  if (!token)
    return res.status(401).send("Unauthorized, please authenticate first.");

  const { channel, text, postAt } = req.body;
  if (!channel || !text || !postAt)
    return res.status(400).send("channel, text and postAt required.");

  try {
    const postAtTimestamp = getUnixTimestampFromDate(new Date(postAt));
    if (postAtTimestamp <= getUnixTimestampFromDate(new Date())) {
      return res.status(400).send("postAt must be a future date/time.");
    }
    const response = await scheduleMessage(
      channel,
      text,
      postAtTimestamp,
      token
    );
    res.json(response);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Retrieve messages
app.get("/message/retrieve", async (req, res) => {
  const token = getToken(demoUserId);
  if (!token)
    return res.status(401).send("Unauthorized, please authenticate first.");

  const { channel, latest, limit } = req.query;
  if (!channel) return res.status(400).send("channel required.");

  try {
    const messages = await getMessages(
      channel,
      token,
      latest,
      false,
      limit ? parseInt(limit) : 20
    );
    res.json(messages);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Edit message
app.post("/message/edit", async (req, res) => {
  const token = getToken(demoUserId);
  if (!token)
    return res.status(401).send("Unauthorized, please authenticate first.");

  const { channel, ts, text } = req.body;
  if (!channel || !ts || !text)
    return res.status(400).send("channel, ts and text required.");

  try {
    const response = await editMessage(channel, ts, text, token);
    res.json(response);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Delete message
app.post("/message/delete", async (req, res) => {
  const token = getToken(demoUserId);
  if (!token)
    return res.status(401).send("Unauthorized, please authenticate first.");

  const { channel, ts } = req.body;
  if (!channel || !ts) return res.status(400).send("channel and ts required.");

  try {
    const response = await deleteMessage(channel, ts, token);
    res.json(response);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Slack message app running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT}/auth/slack to start OAuth flow`);
});
