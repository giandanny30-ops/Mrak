import { SlashCommandBuilder, ChatInputCommandInteraction, Client, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../../config';
import { DARK, FLOWERS, GEMS, NATURE, DIVIDERS, COMBO, UI, MAGIC, HEARTS } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('Prikazuje informacije o serveru'),

  async execute(interaction: ChatInputCommandInteraction) {
    const guild = interaction.guild;
    if (!guild) return;

    await guild.fetch();
    const owner = await guild.fetchOwner().catch(() => null);
    const createdAt = `<t:${Math.floor(guild.createdAt.getTime() / 1000)}:R>`;

    const verificationLevels: Record<number, string> = {
      0: `${NATURE.LEAF} Nema`,
      1: `${FLOWERS.SAKURA} Niska`,
      2: `${DARK.STAR} Srednja`,
      3: `${GEMS.DIAMOND} Visoka`,
      4: `${GEMS.CROWN} Maksimalna`,
    };

    const embed = new EmbedBuilder()
      .setColor(COLORS.PRIMARY)
      .setTitle(`${COMBO.SERVER_TITLE}  ${guild.name}`)
      .setDescription(
        [
          `${DIVIDERS.FLOWERS}`,
          `${DARK.CRESCENT} Informacije o **${guild.name}** serveru`,
          `${DIVIDERS.MOONS}`,
        ].join('\n')
      )
      .setThumbnail(guild.iconURL({ size: 256 }))
      .addFields(
        {
          name: `${GEMS.CROWN} Vlasnik`,
          value: owner?.user.tag ?? 'Nepoznato',
          inline: true,
        },
        {
          name: `${GEMS.DIAMOND} ID`,
          value: `\`${guild.id}\``,
          inline: true,
        },
        {
          name: `${DARK.CRESCENT} Kreiran`,
          value: createdAt,
          inline: true,
        },
        {
          name: `${FLOWERS.SAKURA} Verifikacija`,
          value: verificationLevels[guild.verificationLevel] ?? 'Nepoznato',
          inline: true,
        },
        {
          name: `${MAGIC.SPARKLES} Boost nivo`,
          value: `Nivo **${guild.premiumTier}** (${guild.premiumSubscriptionCount ?? 0} boostova)`,
          inline: true,
        },
        {
          name: `${UI.GLOBE} Regija`,
          value: guild.preferredLocale,
          inline: true,
        },
        {
          name: `${DARK.MOON_FULL} Statistike`,
          value: [
            `${FLOWERS.SAKURA} **Članova:** ${guild.memberCount}`,
            `${NATURE.LEAF} **Kanala:** ${guild.channels.cache.size}`,
            `${GEMS.DIAMOND} **Uloga:** ${guild.roles.cache.size}`,
            `${MAGIC.SPARKLES} **Emojija:** ${guild.emojis.cache.size}`,
          ].join('\n'),
          inline: false,
        },
        {
          name: `${DIVIDERS.GEMS}`,
          value: `${HEARTS.PURPLE} Hvala što si dio **${guild.name}**!`,
          inline: false,
        }
      )
      .setFooter({
        text: `${DARK.MOON_FULL} ${SERVER_NAME} • ${BOT_VERSION}`,
      })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export default command;
