import { GuildMember, PartialGuildMember, TextChannel, EmbedBuilder, Events } from 'discord.js';
import { BotEvent } from '../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../config';
import { getGuildConfig } from '../utils/storage';
import { DARK, NATURE, HEARTS, DIVIDERS, UI } from '../utils/emojis';

const event: BotEvent = {
  name: Events.GuildMemberRemove,
  async execute(member: GuildMember | PartialGuildMember) {
    const config = getGuildConfig(member.guild.id);
    if (!config.goodbyeChannel) return;

    try {
      const channel = await member.guild.channels.fetch(config.goodbyeChannel);
      if (!channel || !channel.isTextBased()) return;

      const avatarUrl = member.user?.displayAvatarURL({ size: 256 }) ?? null;
      const guildIcon = member.guild.iconURL({ size: 256 });

      const embed = new EmbedBuilder()
        .setColor(COLORS.MUTED)
        .setTitle(`${DARK.CRESCENT} Zbogom...`)
        .setDescription(
          [
            `${DIVIDERS.MOONS}`,
            ``,
            `${HEARTS.BROKEN} **${member.user?.tag ?? 'Nepoznat korisnik'}** je napustio/la **${SERVER_NAME}**`,
            ``,
            `${NATURE.LEAF} Ostajemo s lijepim uspomenama ${DARK.MOON_FULL}`,
            `${DARK.STARS} Nadamo se da ćeš se vratiti jednog dana...`,
            ``,
            `${DIVIDERS.ELEGANT}`,
          ].join('\n')
        )
        .addFields({
          name: `${UI.CHART} Preostalo članova`,
          value: `**${member.guild.memberCount}**`,
          inline: true,
        })
        .setFooter({
          text: `${DARK.CRESCENT} ${SERVER_NAME} • ${BOT_VERSION}`,
          iconURL: guildIcon ?? undefined,
        })
        .setTimestamp();

      if (avatarUrl) embed.setThumbnail(avatarUrl);

      await (channel as TextChannel).send({ embeds: [embed] });
    } catch (error) {
      console.error('Greška pri slanju goodbye poruke:', error);
    }
  },
};

export default event;
