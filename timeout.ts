import {
  Message, Client, EmbedBuilder, TextChannel,
  GuildMember, Events, PermissionFlagsBits,
} from 'discord.js';
import { BotEvent } from '../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../config';
import { getGuildConfig } from '../utils/storage';

// ─── NSFW keyword master list ────────────────────────────────────────────────
// Obuhvata engleski + balkanski jezik, GIF naslove, Tenor URL-ove
const NSFW_KEYWORDS: string[] = [
  // Muški organi
  'dick', 'cock', 'penis', 'boner', 'phallus', 'shaft', 'schlong', 'wiener',
  'dong', 'member', 'junk', 'manhood', 'erection', 'hardon', 'hard-on',
  // Balkanski — muški
  'kurac', 'kurčina', 'kurcina', 'pimpek', 'nadrkalj', 'kita', 'karac',
  // Ženski organi
  'pussy', 'vagina', 'vulva', 'clit', 'clitoris',
  // Balkanski — ženski
  'picka', 'pička', 'šija', 'sija', 'muda',
  // Seksualni akti
  'porn', 'porno', 'xxx', 'nsfw', 'nude', 'nudes', 'naked', 'sex', 'sexy',
  'fucking', 'fucked', 'blowjob', 'handjob', 'cumshot', 'cum', 'jizz',
  'masturbat', 'orgasm', 'creampie', 'gangbang', 'threesome', 'anal',
  'fisting', 'rape', 'incest', 'hentai', 'tentacle',
  // Balkanski — seksualni akti
  'jebi', 'jebanje', 'jebati', 'jebo', 'jeba', 'piči', 'picku',
  'podjebi', 'najebi', 'sisa', 'sisati', 'lizati', 'svrstati', 'kenjati',
  // Grudi / tijelo
  'boob', 'boobs', 'tit', 'tits', 'titties', 'nipple', 'areola', 'busty',
  'sisa', 'sise', 'dupe', 'guzica', 'stražnjica',
  // GIF / media naslovi koji su karakteristični
  'oh yeah take it', 'take it', 'deep throat', 'big dick', 'small dick',
  'show cock', 'show dick', 'rate my', 'sizeable', 'uncut',
  // Platforme/sitovi
  'onlyfans', 'only fans', 'pornhub', 'xvideos', 'xhamster', 'redtube',
  'youporn', 'brazzers', 'bangbros', 'realitykings',
];

// Regex pattern (case-insensitive, word boundary sensitive)
const NSFW_PATTERN = new RegExp(
  NSFW_KEYWORDS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'i'
);

// Tenor/Giphy URL pattern
const GIF_URL_PATTERN = /tenor\.com|giphy\.com|media\.discordapp|cdn\.discordapp.*\.gif/i;

function containsNsfw(text: string): boolean {
  return NSFW_PATTERN.test(text);
}

function checkMessage(message: Message): { flagged: boolean; reason: string } {
  // Provjeri tekst poruke
  if (message.content && containsNsfw(message.content)) {
    return { flagged: true, reason: `NSFW tekst detektovan: \`${message.content.slice(0, 60)}\`` };
  }

  // Provjeri embeds (GIF-ovi iz Tenor-a i sl.)
  for (const embed of message.embeds) {
    const parts = [
      embed.title ?? '',
      embed.description ?? '',
      embed.url ?? '',
      embed.image?.url ?? '',
      embed.thumbnail?.url ?? '',
    ].join(' ');
    if (containsNsfw(parts)) {
      return { flagged: true, reason: `NSFW GIF/embed detektovan: \`${(embed.title ?? embed.url ?? 'bez naslova').slice(0, 60)}\`` };
    }
    // GIF URL provjera
    if (embed.url && GIF_URL_PATTERN.test(embed.url) && containsNsfw(embed.url)) {
      return { flagged: true, reason: `NSFW GIF URL: \`${embed.url.slice(0, 80)}\`` };
    }
  }

  // Provjeri privitke (slike/videe)
  for (const att of message.attachments.values()) {
    const combined = [att.name ?? '', att.url, att.description ?? ''].join(' ');
    if (containsNsfw(combined)) {
      return { flagged: true, reason: `NSFW privitak: \`${att.name ?? att.url.slice(0, 60)}\`` };
    }
    // Eksplicitni NSFW fajl tipovi koji nisu slike
    if (att.contentType) {
      const lower = att.contentType.toLowerCase();
      if (lower.includes('video') || lower.includes('gif')) {
        if (containsNsfw(att.name ?? '')) {
          return { flagged: true, reason: `NSFW video/gif: \`${att.name ?? ''}\`` };
        }
      }
    }
  }

  // Provjeri sticker-e
  for (const sticker of message.stickers.values()) {
    if (containsNsfw(sticker.name)) {
      return { flagged: true, reason: `NSFW sticker: \`${sticker.name}\`` };
    }
  }

  return { flagged: false, reason: '' };
}

const event: BotEvent = {
  name: Events.MessageCreate,
  async execute(message: Message, client: Client) {
    // Preskoči botove i DM
    if (message.author.bot) return;
    if (!message.guild)      return;

    const config    = getGuildConfig(message.guild.id);
    const nsfwCfg   = config.nsfwFilter;

    // Filter mora biti uključen
    if (!nsfwCfg?.enabled) return;

    // Preskoči exempt kanale
    if (nsfwCfg.exemptChannels?.includes(message.channelId)) return;

    // Preskoči NSFW kanale (Discord ih označava)
    if ((message.channel as TextChannel).nsfw) return;

    // Provjeri dozvole bota — mora moći brisati poruke
    const botMember = message.guild.members.me;
    if (!botMember?.permissions.has(PermissionFlagsBits.ManageMessages)) return;

    // Preskoči administratore
    const member = message.member as GuildMember;
    if (member.permissions.has(PermissionFlagsBits.Administrator)) return;

    // ─── Provjera ─────────────────────────────────────────
    const check = checkMessage(message);
    if (!check.flagged) return;

    // ─── Akcija ───────────────────────────────────────────
    try {
      await message.delete();
    } catch { /* poruka već obrisana */ }

    const action = nsfwCfg.action ?? 'timeout';

    if (action === 'timeout') {
      const duration = (nsfwCfg.timeoutDuration ?? 600) * 1_000;
      try {
        await member.timeout(duration, `Auto-mod: NSFW sadržaj — ${check.reason}`);
      } catch { /* nema dozvola */ }
    } else if (action === 'ban') {
      try {
        await member.ban({ reason: `Auto-mod: NSFW sadržaj — ${check.reason}`, deleteMessageSeconds: 86400 });
      } catch { /* nema dozvola */ }
    }

    // ─── DM korisniku ─────────────────────────────────────
    const actionLabel =
      action === 'ban'     ? `🔨 **Dobio si ban** sa servera` :
      action === 'timeout' ? `⏱️ **Dobio si timeout** od ${Math.floor((nsfwCfg.timeoutDuration ?? 600) / 60)} minuta` :
                             `🗑️ **Poruka obrisana**`;

    const dmEmbed = new EmbedBuilder()
      .setColor(COLORS.ERROR)
      .setTitle('🚫 Auto-Mod: NSFW sadržaj uklonjen')
      .setThumbnail('https://img.icons8.com/fluency/96/no-image.png')
      .setDescription(
        `Tvoja poruka na serveru **${message.guild.name}** je uklonjena jer krši pravila.\n\n` +
        `📋 **Razlog:** ${check.reason}\n\n` +
        `${actionLabel}\n\n` +
        `*Ako smatraš da je ovo greška, kontaktiraj moderatora.*`
      )
      .setFooter({ text: `${SERVER_NAME} Auto-Mod • ${BOT_VERSION}` })
      .setTimestamp();

    try { await message.author.send({ embeds: [dmEmbed] }); } catch { /* DM blokirani */ }

    // ─── Log u mod kanal ──────────────────────────────────
    const logChannelId = nsfwCfg.logChannel ?? config.logsChannel;
    if (!logChannelId) return;

    try {
      const logChannel = await message.guild.channels.fetch(logChannelId);
      if (!logChannel?.isTextBased()) return;

      const actionIcon =
        action === 'ban'     ? '🔨 **BAN**'     :
        action === 'timeout' ? '⏱️ **TIMEOUT**'  :
                               '🗑️ **OBRISANO**';

      const logEmbed = new EmbedBuilder()
        .setColor(COLORS.ERROR)
        .setTitle('🚫 NSFW sadržaj uhvaćen!')
        .setThumbnail('https://img.icons8.com/fluency/96/no-image.png')
        .setDescription(
          `**Korisnik:** ${message.author} (\`${message.author.tag}\`)\n` +
          `**Kanal:** <#${message.channelId}>\n` +
          `**Razlog:** ${check.reason}\n` +
          `**Akcija:** ${actionIcon}\n\n` +
          (message.content ? `**Sadržaj poruke:**\n\`\`\`${message.content.slice(0, 400)}\`\`\`` : '')
        )
        .addFields(
          { name: '👤 ID korisnika', value: `\`${message.author.id}\``, inline: true },
          { name: '📅 Vrijeme',      value: `<t:${Math.floor(Date.now()/1000)}:F>`, inline: true },
        )
        .setFooter({ text: `${SERVER_NAME} Auto-Mod` })
        .setTimestamp();

      await (logChannel as TextChannel).send({ embeds: [logEmbed] });
    } catch (e) {
      console.error('NSFW log greška:', e);
    }
  },
};

export default event;
