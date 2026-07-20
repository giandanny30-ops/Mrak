import {
  GuildMember, TextChannel, EmbedBuilder,
  ActionRowBuilder, ButtonBuilder, ButtonStyle, Events, Client,
} from 'discord.js';
import { BotEvent } from '../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../config';
import { getGuildConfig } from '../utils/storage';
import { checkRaid } from '../utils/antiRaid';
import {
  DARK, FLOWERS, NATURE, HEARTS, GEMS,
  DIVIDERS, COMBO, UI, CREATURES,
} from '../utils/emojis';

const event: BotEvent = {
  name: Events.GuildMemberAdd,
  async execute(member: GuildMember, client: Client) {
    // ─── Anti-Raid check (first) ──────────────────
    await checkRaid(member, client).catch(console.error);

    // ─── Welcome message ──────────────────────────
    const config = getGuildConfig(member.guild.id);
    if (!config.welcomeChannel) return;

    try {
      const channel = await member.guild.channels.fetch(config.welcomeChannel);
      if (!channel || !channel.isTextBased()) return;

      const memberCount = member.guild.memberCount;
      const avatarUrl   = member.user.displayAvatarURL({ size: 256 });
      const guildIcon   = member.guild.iconURL({ size: 256 }) ?? avatarUrl;

      const embed = new EmbedBuilder()
        .setColor(COLORS.PRIMARY)
        .setTitle(`${COMBO.WELCOME_TITLE}  Dobrodošao/la na ${SERVER_NAME}!`)
        .setThumbnail(avatarUrl)
        .setImage('https://img.icons8.com/fluency/128/confetti.png')
        .setDescription(
          `${DIVIDERS.FLOWERS}\n\n` +
          `${FLOWERS.SAKURA} Drago nam je što si tu, ${member}!\n` +
          `${NATURE.LEAF} Pročitaj pravila i upoznaj se sa serverom\n` +
          `${DARK.CRESCENT} Ukrasi profil i budi dio naše zajednice\n` +
          `${HEARTS.PURPLE} Uži i zabavi se sa nama!\n\n` +
          `${DIVIDERS.MOONS}`
        )
        .addFields(
          { name: `${GEMS.CROWN} Član`,      value: `${member.user.tag}`,                  inline: true },
          { name: `${DARK.STAR} Redni broj`, value: `**#${memberCount}**`,                  inline: true },
          { name: `${UI.CALENDAR} Nalog`,    value: `<t:${Math.floor(member.user.createdAt.getTime()/1000)}:R>`, inline: true },
        )
        .setFooter({
          text: `${DARK.MOON_FULL} Vi ste naš ${memberCount}. član! ${UI.ORANGE} ${SERVER_NAME} • ${BOT_VERSION}`,
          iconURL: guildIcon ?? undefined,
        })
        .setTimestamp();

      const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
        new ButtonBuilder()
          .setCustomId(`welcome_greet_${member.id}`)
          .setLabel('Poželi dobrodošlicu')
          .setEmoji('🌸')
          .setStyle(ButtonStyle.Primary),
        new ButtonBuilder()
          .setCustomId('welcome_music')
          .setLabel('Muzika')
          .setEmoji('🎵')
          .setStyle(ButtonStyle.Secondary),
        new ButtonBuilder()
          .setCustomId('welcome_rules')
          .setLabel('Pravila')
          .setEmoji('📜')
          .setStyle(ButtonStyle.Success),
      );

      await (channel as TextChannel).send({ embeds: [embed], components: [row] });
    } catch (error) {
      console.error('Greška pri slanju welcome poruke:', error);
    }
  },
};

export default event;
