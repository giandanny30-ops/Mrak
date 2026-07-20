import { Client, Events, REST, Routes, Collection } from 'discord.js';
import { BotEvent, BotCommand } from '../types';
import { loadEmojiIds } from '../utils/emojiLoader';
import { uploadAppEmojis } from '../utils/emojiUploader';

const event: BotEvent = {
  name: Events.ClientReady,
  once: true,
  async execute(client: Client) {
    if (!client.user) return;

    // Load any previously uploaded emoji IDs from cache
    loadEmojiIds();

    console.log('\n🌕 ════════════════════════════════ 🌕');
    console.log('🌸  Mrak Bot je ONLINE!');
    console.log(`👑  Tag: ${client.user.tag}`);
    console.log(`🌟  ID:  ${client.user.id}`);
    console.log(`🌿  Servera: ${client.guilds.cache.size}`);
    console.log('🌕 ════════════════════════════════ 🌕\n');

    client.user.setPresence({
      activities: [{ name: '🌙 Mrak™ | /help', type: 3 }],
      status: 'online',
    });

    // Register slash commands
    const commands = (client as any).commands as Collection<string, BotCommand>;
    const commandData = commands.map((cmd) => cmd.data.toJSON());
    const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_BOT_TOKEN!);

    try {
      console.log(`🌸 Registrujem ${commandData.length} slash komandi globalno...`);
      await rest.put(Routes.applicationCommands(client.user.id), { body: commandData });
      console.log('✨ Slash komande registrovane uspješno!\n');
    } catch (error) {
      console.error('❌ Greška pri registraciji komandi:', error);
    }

    // Upload application emojis to Discord Developer Portal
    // This runs once; results are cached in data/app-emojis.json
    try {
      await uploadAppEmojis(client.user.id, process.env.DISCORD_BOT_TOKEN!);
    } catch (error) {
      console.error('⚠️  Emoji upload greška (bot nastavlja sa Unicode fallbackom):', error);
    }
  },
};

export default event;
