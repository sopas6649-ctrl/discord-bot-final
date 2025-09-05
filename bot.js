require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const moment = require("moment-timezone");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages]
});

const users = [
  { name: "Sopa", tz: "America/Lima" },
  { name: "Oscar", tz: "America/Mexico_City" },
  { name: "Rubignius", tz: "Europe/Madrid" },
  { name: "Cleans", tz: "America/Argentina/Buenos_Aires" },
  { name: "Albore", tz: "America/La_Paz" }
];

const CHANNEL_ID = process.env.CHANNEL_ID;
let messageId = null;

client.once("ready", async () => {
  console.log(`✅ Bot conectado como ${client.user.tag}`);
  const channel = await client.channels.fetch(CHANNEL_ID);

  if (!messageId) {
    const msg = await channel.send("Preparando horas...");
    messageId = msg.id;
  }

  async function updateTime() {
    const now = new Date();
    let content = "🕒 **Horas locales**\n";
    for (const user of users) {
      content += `${user.name} — ${moment(now).tz(user.tz).format("HH:mm")}\n`;
    }

    try {
      const msg = await channel.messages.fetch(messageId);
      await msg.edit(content);
    } catch (err) {
      console.error("❌ Error editando mensaje:", err);
    }
  }

  setInterval(updateTime, 60 * 1000);
  updateTime();
});

client.login(process.env.DISCORD_TOKEN);
