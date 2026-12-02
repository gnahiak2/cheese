import { App } from "@slack/bolt";
import { isCheesy } from "./cheese.ts";

const REQUIRED_ENV_VARS = ["SLACK_BOT_TOKEN", "SLACK_APP_TOKEN"] as const;
const REACTION_NAME = "let-us-cheese";

const missingEnvVars = REQUIRED_ENV_VARS.filter((name) => !process.env[name]?.trim());
if (missingEnvVars.length > 0) {
  console.error(
    `Missing required environment variable(s): ${missingEnvVars.join(", ")}.\n` +
      "Copy .env.example to .env and fill in the values from your Slack app settings.",
  );
  process.exit(1);
}

/** Slack returns `already_reacted` when the bot already added this reaction. */
function isAlreadyReacted(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  const data = "data" in error ? error.data : undefined;
  return (
    typeof data === "object" &&
    data !== null &&
    "error" in data &&
    data.error === "already_reacted"
  );
}

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
});

app.message(/cheese/i, async ({ message, client, context, logger }) => {
  // Ignore bot messages (including our own) and subtypes such as message_changed,
  // message_deleted, channel_join, which have no usable text/timestamp.
  if (message.subtype !== undefined) return;
  if ("bot_id" in message && message.bot_id) return;
  if (message.user !== undefined && message.user === context.botUserId) return;

  const text = "text" in message ? message.text : undefined;
  if (!isCheesy(text)) return;

  try {
    await client.reactions.add({
      channel: message.channel,
      timestamp: message.ts,
      name: REACTION_NAME,
    });
  } catch (error) {
    if (isAlreadyReacted(error)) return;
    logger.error(`Failed to add :${REACTION_NAME}: reaction`, error);
  }
});

await app.start();
console.log("⚡️ Let Us Cheese bot is running (Socket Mode)");
