import { Client } from 'meowsab';
import { group, access } from "./system/control.js";
import UltraDB from "./system/UltraDB.js";
import sub from './sub.js';

const client = new Client({
  phoneNumber: '201015886713',
  prefix: [".", "/", "!"],
  owners: [
    { name: "𝗠𝗘𝗗𝗢",    lid: "121333396553819@lid",  jid: "201015886713@s.whatsapp.net" },
    { name: "emam",      lid: "221307316789354@lid",  jid: "201070310923@s.whatsapp.net" },
    { name: "Sukuna",    jid: "201070310923@s.whatsapp.net", lid: "50414477168824@lid" },
    { name: "عمورتي",    jid: "201070310923@s.whatsapp.net", lid: "51664513925368@lid" },
    { name: "Yasin",     jid: "201070310923@s.whatsapp.net", lid: "201070310923@lid" }
  ],
  settings: { noWelcome: false },
  commandsPath: './plugins'
});

client.onGroupEvent(group);
client.onCommandAccess(access);

if (!global.db) global.db = new UltraDB();

const { config } = client;
config.info = {
  nameBot:     "𝗛𝘅𝗛 | 𝗕𝗢𝗧 ✦",
  nameChannel: "𝗛𝘅𝗛 | 𝗕𝗢𝗧 ✦",
  idChannel:   "120363411507970213@newsletter",
  urls: {
    repo:    "https://github.com/deveni0/Pomni-AI",
    api:     "https://emam-api.web.id",
    channel: "https://whatsapp.com/channel/0029VaQim2bAu3aPsRVaDq3v"
  },
  copyright: { pack: '𝗛𝘅𝗛 | 𝗕𝗢𝗧 ✦', author: 'GON' },
  // ✅ نفس URL format الـ original - الـ framework بيعمل fetch
  images: [
    "https://file.garden/adz8Hacs3i1SpCKT/IMG-20260611-WA0094.jpg",
    "https://file.garden/adz8Hacs3i1SpCKT/IMG-20260611-WA0094.jpg",
    "https://file.garden/adz8Hacs3i1SpCKT/IMG-20260611-WA0094.jpg",
    "https://file.garden/adz8Hacs3i1SpCKT/IMG-20260611-WA0094.jpg"
  ]
};

client.start();
setTimeout(async () => { if (client.commandSystem) sub(client); }, 2000);
process.on('uncaughtException', (e) => { if (e.message.includes('rate-overlimit')) {} });
process.on('unhandledRejection', (err) => { console.error('Unhandled:', err) });
