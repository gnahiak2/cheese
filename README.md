# Let Us Cheese

A Slack bot that adds the custom emoji reaction `:let-us-cheese:` to every
message that mentions **cheese** (case-insensitive, so "Cheese!", "cheeses",
and "cheeseburger" all count).

Built with [Bun](https://bun.com) and [Bolt for JavaScript](https://tools.slack.dev/bolt-js/),
running in Socket Mode so no public URL is needed.

## Setup

1. **Create the app from the manifest.** Go to
   [api.slack.com/apps](https://api.slack.com/apps) → *Create New App* →
   *From an app manifest*, pick your workspace, and paste the contents of
   [`manifest.json`](./manifest.json).

2. **Generate an app-level token.** In *Basic Information* → *App-Level
   Tokens*, create a token with the `connections:write` scope and copy the
   `xapp-…` value.

3. **Install the app to your workspace.** *Install App* → *Install to
   Workspace*, then copy the bot token (`xoxb-…`) from *OAuth & Permissions*.

4. **Upload the emoji.** If your workspace does not have a custom
   `:let-us-cheese:` emoji yet, add one under *Settings → Customize →
   Emoji* (any image works; the file must be named `let-us-cheese`).

5. **Invite the bot** to every channel where it should react. It can only
   see messages in channels it has joined.

6. **Configure the environment.** Copy the example file and fill it in:

   ```bash
   cp .env.example .env
   ```

   ```dotenv
   SLACK_BOT_TOKEN=xoxb-…
   SLACK_APP_TOKEN=xapp-…
   ```

   Bun loads `.env` automatically, so no dotenv package is needed. In Socket
   Mode `SLACK_SIGNING_SECRET` is optional.

7. **Run the bot:**

   ```bash
   bun install
   bun start
   ```

   To restart on file changes during development, use `bun run dev`.

## Run with Docker

Socket Mode connects outbound, so the container needs no published ports.

```bash
cp .env.example .env   # then fill in SLACK_BOT_TOKEN and SLACK_APP_TOKEN
docker compose up -d --build
docker compose logs -f
```

The bot restarts automatically unless stopped (`restart: unless-stopped`).
Stop it with `docker compose down`.

## Tests

```bash
bun test    # unit tests for the cheese matcher
bun check   # type checking
```
