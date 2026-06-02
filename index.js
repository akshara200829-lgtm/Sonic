require("dotenv").config();
const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

// ─── General Commands ───────────────────────────────────────────

app.command("/sl-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `🏓 Pong!\nLatency: ${latency}ms` });
});

app.command("/sl-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text: `🤖 *Slackie Bot Help*

*General Commands:*
/sl-help - Show this menu
/sl-qotd - Get the quote of the day
/sl-trivia - Get a random trivia question
/sl-dadjoke - Get a random dad joke
/sl-urban <term> - Look up a term on Urban Dictionary
/sl-ping - Check if Slackie is alive

*Utility Commands:*
/sl-weather <city> - Get weather info
/sl-remind <task> - Set a reminder
/sl-poll <question> - Create a poll
/sl-userinfo @user - Get user info

*Tech Tools:*
/sl-dns <domain> - DNS record lookup
/sl-ip <ip> - Get IP info`
  });
});

app.command("/sl-qotd", async ({ ack, respond }) => {
  await ack();
  const res = await fetch("https://zenquotes.io/api/today");
  const data = await res.json();
  await respond({ text: `💬 *Quote of the Day:*\n_"${data[0].q}"_\n— ${data[0].a}` });
});

app.command("/sl-trivia", async ({ ack, respond }) => {
  await ack();
  const res = await fetch("https://opentdb.com/api.php?amount=1&type=multiple");
  const data = await res.json();
  const q = data.results[0];
  const answers = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);
  await respond({
    text: `🧠 *Trivia:* ${q.question}\n\nOptions:\n${answers.map((a, i) => `${i + 1}. ${a}`).join("\n")}\n\n||✅ Answer: ${q.correct_answer}||`
  });
});

app.command("/sl-dadjoke", async ({ ack, respond }) => {
  await ack();
  const res = await fetch("https://icanhazdadjoke.com/", {
    headers: { Accept: "application/json" }
  });
  const data = await res.json();
  await respond({ text: `😄 ${data.joke}` });
});

app.command("/sl-urban", async ({ command, ack, respond }) => {
  await ack();
  const term = command.text.trim();
  if (!term) return respond({ text: "Usage: /sl-urban <term>" });
  const res = await fetch(`https://api.urbandictionary.com/v0/define?term=${encodeURIComponent(term)}`);
  const data = await res.json();
  if (!data.list.length) return respond({ text: `No results found for *${term}*` });
  const entry = data.list[0];
  await respond({ text: `📖 *${entry.word}*\n${entry.definition}\n\n_Example: ${entry.example}_` });
});

// ─── Utility Commands ────────────────────────────────────────────

app.command("/sl-weather", async ({ command, ack, respond }) => {
  await ack();
  const city = command.text.trim();
  if (!city) return respond({ text: "Usage: /sl-weather <city>" });
  const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=3`);
  const text = await res.text();
  await respond({ text: `🌤️ ${text}` });
});

app.command("/sl-userinfo", async ({ command, ack, respond, client }) => {
  await ack();
  const match = command.text.match(/<@([A-Z0-9]+)/);
  if (!match) return respond({ text: "Usage: /sl-userinfo @user" });
  const userId = match[1];
  const info = await client.users.info({ user: userId });
  const u = info.user;
  await respond({
    text: `👤 *User Info*\nName: ${u.real_name}\nUsername: @${u.name}\nTimezone: ${u.tz}\nAdmin: ${u.is_admin ? "Yes" : "No"}`
  });
});

app.command("/sl-remind", async ({ command, ack, respond }) => {
  await ack();
  const task = command.text.trim();
  if (!task) return respond({ text: "Usage: /sl-remind <task>" });
  await respond({ text: `⏰ Got it! I'll remind you about: *${task}*\n_(Reminder system coming soon!)_` });
});

app.command("/sl-poll", async ({ command, ack, respond }) => {
  await ack();
  const text = command.text.trim();
  if (!text) return respond({ text: "Usage: /sl-poll <question>" });
  await respond({
    text: `📊 *Poll:* ${text}\n\nReact with:\n👍 Yes\n👎 No\n🤷 Maybe`
  });
});

// ─── Tech Tools ──────────────────────────────────────────────────

app.command("/sl-dns", async ({ command, ack, respond }) => {
  await ack();
  const domain = command.text.trim();
  if (!domain) return respond({ text: "Usage: /sl-dns <domain>" });
  const res = await fetch(`https://dns.google/resolve?name=${domain}&type=A`);
  const data = await res.json();
  const records = data.Answer?.map(r => r.data).join(", ") || "No A records found";
  await respond({ text: `🔍 *DNS Lookup:* ${domain}\nA Records: ${records}` });
});

app.command("/sl-ip", async ({ command, ack, respond }) => {
  await ack();
  const ip = command.text.trim();
  if (!ip) return respond({ text: "Usage: /sl-ip <ip>" });
  const res = await fetch(`http://ip-api.com/json/${ip}`);
  const data = await res.json();
  await respond({
    text: `🌐 *IP Info:* ${ip}\nCountry: ${data.country}\nCity: ${data.city}\nISP: ${data.isp}\nOrg: ${data.org}`
  });
});

// ─── Start ───────────────────────────────────────────────────────

(async () => {
  await app.start();
  console.log("⚡ Slackie is running!");
})();