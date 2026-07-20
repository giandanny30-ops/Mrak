import { Client, TextChannel, EmbedBuilder } from 'discord.js';
import { getGuildConfig } from './storage';

export async function sendLog(client: Client, guildId: string, embed: EmbedBuilder): Promise<void> {
  try {
    const config = getGuildConfig(guildId);
    if (!config.logChannel) return;

    const channel = await client.channels.fetch(config.logChannel);
    if (channel && channel.isTextBased()) {
      await (channel as TextChannel).send({ embeds: [embed] });
    }
  } catch {
    // Log channel not found or missing permissions — silently skip
  }
}
