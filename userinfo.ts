import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../types';
import { getWarns, clearWarns } from '../../utils/storage';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../../config';
import { DARK, FLOWERS, MAGIC, DIVIDERS, COMBO, UI } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('warnings')
    .setDescription('Pregled ili brisanje upozorenja')
    .addSubcommand((sub) =>
      sub.setName('lista').setDescription('Lista upozorenja')
        .addUserOption((o) => o.setName('korisnik').setDescription('Korisnik').setRequired(true))
    )
    .addSubcommand((sub) =>
      sub.setName('clear').setDescription('Briše sva upozorenja')
        .addUserOption((o) => o.setName('korisnik').setDescription('Korisnik').setRequired(true))
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction: ChatInputCommandInteraction) {
    const sub = interaction.options.getSubcommand();
    const targetUser = interaction.options.getUser('korisnik', true);
    if (!interaction.guild) return;

    if (sub === 'lista') {
      const warns = getWarns(interaction.guild.id, targetUser.id);

      if (warns.length === 0) {
        return interaction.reply({
          embeds: [
            new EmbedBuilder()
              .setColor(COLORS.SUCCESS)
              .setTitle(`${MAGIC.SPARKLES} Nema upozorenja`)
              .setDescription(`${DIVIDERS.FLOWERS}\n\n${FLOWERS.SAKURA} **${targetUser.tag}** je čist/a — nema upozorenja!\n\n${DIVIDERS.MOONS}`)
              .setThumbnail(targetUser.displayAvatarURL())
              .setFooter({ text: `${DARK.MOON_FULL} ${SERVER_NAME} • ${BOT_VERSION}` })
              .setTimestamp(),
          ],
        });
      }

      const warnList = warns.slice(-10).map((w, i) =>
        `${MAGIC.SPARKLES} **${i + 1}.** \`${w.id}\`\n${DARK.CRESCENT} ${w.reason}\n${UI.CALENDAR} <t:${Math.floor(new Date(w.timestamp).getTime() / 1000)}:R> — ${FLOWERS.SAKURA} ${w.moderatorTag}`
      ).join('\n\n');

      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(COLORS.WARNING)
            .setTitle(`${COMBO.WARN_TITLE}  Upozorenja — ${targetUser.tag}`)
            .setDescription(`${DIVIDERS.FLOWERS}\n\n${warnList}\n\n${DIVIDERS.MOONS}`)
            .setThumbnail(targetUser.displayAvatarURL())
            .setFooter({ text: `${DARK.MOON_FULL} Ukupno: ${warns.length} | ${SERVER_NAME} • ${BOT_VERSION}` })
            .setTimestamp(),
        ],
      });
    }

    if (sub === 'clear') {
      const count = clearWarns(interaction.guild.id, targetUser.id);
      return interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(COLORS.SUCCESS)
            .setTitle(`${MAGIC.SPARKLES} Upozorenja obrisana`)
            .setDescription(`${DIVIDERS.FLOWERS}\n\n${FLOWERS.SAKURA} Obrisano **${count}** upozorenja za **${targetUser.tag}**\n\n${DIVIDERS.MOONS}`)
            .setFooter({ text: `${DARK.MOON_FULL} ${SERVER_NAME} • ${BOT_VERSION}` })
            .setTimestamp(),
        ],
      });
    }
  },
};

export default command;
