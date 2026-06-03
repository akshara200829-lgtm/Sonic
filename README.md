# Sonic 🤖

A fun and techy Slack bot built with Node.js and Slack Bolt.

## Commands

### General
- `/sl-ping` - Check if Sonic is alive
- `/sl-help` - Show all available commands
- `/sl-qotd` - Get the quote of the day
- `/sl-trivia` - Get a random trivia question
- `/sl-dadjoke` - Get a random dad joke
- `/sl-urban <term>` - Look up a term on Urban Dictionary

### Utility
- `/sl-weather <city>` - Get weather info
- `/sl-remind <task>` - Set a reminder
- `/sl-poll <question>` - Create a quick poll
- `/sl-userinfo @user` - Get info about a Slack user

### Tech Tools
- `/sl-dns <domain>` - DNS record lookup
- `/sl-ip <ip>` - Get IP info

## Setup

1. Clone the repo
2. Run `npm install`
3. Create a `.env` file with your Slack tokens
4. Run `node index.js`

## Deployment

Deployed on Hack Club Nest running 24/7 via systemd.
