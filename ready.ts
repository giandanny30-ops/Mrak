import { Client, Guild, GuildMember, PermissionFlagsBits, TextChannel } from 'discord.js';
import { RaidTracker } from '../types';
import { getGuildConfig, setGuildConfig } from './storage';
import { DARK, MAGIC } from './emojis';
import { EmbedBuilder } from 'discord.js';
import { COLORS } from '../config';

const trackers = new Map<string, RaidTracker>();
const WINDOW_MS = 30_000;    // 30 sekundi
const DEFAULT_THRESHOLD = 8; // 8 joinova u 30s = raid

export function trackJoin(guildId: string): RaidTracker {
  const now = Date.now();
  let tracker = trackers.get(guildId);
  if (!tracker) {
    tracker = { joinTimestamps: [], alerted: false };
    trackers.set(guildId, tracker);
  }
  // Izbaci stare timestampove
  tracker.joinTimestamps = tracker.joinTimestamps.filter(t => now - t < WINDOW_MS);
  tracker.joinTimestamps.push(now);
  return tracker;
}

export function resetRaidTracker(guildId: string): void {
  trackers.delete(guildId);
  setGuildConfig(guildId, { antiRaidLocked: false });
}

export async function checkRaid(member: GuildMember, client: Client): Promise<void> {
  const { guild } = member;
  const cfg = getGuildConfig(guild.id);

  if (!cfg.antiRaidEnabled) return;

  const threshold = cfg.antiRaidThreshold ?? DEFAULT_THRESHOLD;
  const tracker   = trackJoin(guild.id);

  if (tracker.joinTimestamps.length < threshold) return;
  if (tracker.alerted) return;

  tracker.alerted = true;
  setGuildConfig(guild.id, { antiRaidLocked: true });

  console.log(`⚠️  [ANTIRAID] Raid detektovan na ${guild.name} (${tracker.joinTimestamps.length} joina/${WINDOW_MS/1000}s)`);

  // ─── Lockdown svih text kanala ───────────────────
  let lockedCount = 0;
  try {
    for (const [, ch] of guild.channels.cache) {
      if (!ch.isTextBased()) continue;
      try {
        await ch.permissionOverwrites.edit(guild.roles.everyone, {
          SendMessages: false,
          AddReactions: false,
        });
        lockedCount++;
      } catch { /* skip ako nema permisija */ }
    }
  } catch { /* ignore */ }

  // ─── Pošalji upozorenje u log kanal ─────────────
  if (cfg.logsChannel) {
    const logCh = guild.channels.cache.get(cfg.logsChannel) as TextChannel | undefined;
    if (logCh) {
      const embed = new EmbedBuilder()
        .setColor(COLORS.ERROR)
        .setTitle(`${MAGIC.LIGHTNING} ⚠️ RAID DETEKTOVAN ${MAGIC.LIGHTNING}`)
        .setThumbnail('https://img.icons8.com/fluency/96/security-shield-red.png')
        .setDescription(
          `${DARK.STARS} **Server je zaključan!**\n` +
          `${MAGIC.FIRE} Detektovano **${tracker.joinTimestamps.length}** joinova za **30 sekundi**.\n\n` +
          `${DARK.CRESCENT} Zaključano **${lockedCount}** kanala.\n` +
          `${DARK.STARS} Pokrenite \`/antiraid unlock\` kada raid završi.`
        )
        .addFields(
          { name: `${MAGIC.LIGHTNING} Threshold`, value: `${threshold} joinova / 30s`, inline: true },
          { name: `${DARK.MOON_FULL} Detektovano`, value: `${tracker.joinTimestamps.length} joinova`, inline: true },
          { name: `⏰ Vreme`, value: `<t:${Math.floor(Date.now()/1000)}:T>`, inline: true },
        )
        .setFooter({ text: '🌙 Mrak Anti-Raid System' })
        .setTimestamp();

      await logCh.send({ embeds: [embed], content: `@everyone ⚠️ **RAID ALERT**` }).catch(() => {});
    }
  }

  // Resetuj tracker posle 5 minuta
  setTimeout(() => {
    tracker.alerted = false;
    tracker.joinTimestamps = [];
  }, 300_000);
}
