import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client } from 'discord.js';
import { BotCommand } from '../../types';
import { successEmbed, errorEmbed, logEmbed } from '../../utils/embed';
import { sendLog } from '../../utils/log';
import { addWarn, getWarns } from '../../utils/storage';
import { COLORS } from '../../config';
import { DARK, FLOWERS, DIVIDERS, COMBO, MAGIC } from '../../utils/emojis';
import { randomUUID } from 'crypto';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Upozorava korisnika')
    .addUserOption((o) => o.setName('korisnik').setDescription('Korisnik').setRequired(true))
    .addStringOption((o) => o.setName('razlog').setDescription('Razlog upozorenja').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction: ChatInputCommandInteraction, client: Client) {
    const targetUser = interaction.options.getUser('korisnik', true);
    const reason = interaction.options.getString('razlog', true);
    if (!interaction.guild) return;

    const warn = {
      id: randomUUID().slice(0, 8),
      reason,
      moderatorId: interaction.user.id,
      moderatorTag: interaction.user.tag,
      timestamp: new Date().toISOString(),
    };

    addWarn(interaction.guild.id, targetUser.id, warn);
    const allWarns = getWarns(interaction.guild.id, targetUser.id);

    await interaction.reply({
      embeds: [
        successEmbed(
          [
            `${DIVIDERS.FLOWERS}`,
            ``,
            `${MAGIC.SPARKLES} **${targetUser.tag}** je upozoren/a!`,
            `${DARK.CRESCENT} **Razlog:** ${reason}`,
            `${DARK.STAR} **Ukupno upozorenja:** ${allWarns.length}`,
            `${FLOWERS.SAKURA} **ID:** \`${warn.id}\``,
          ].join('\n'),
          `${COMBO.WARN_TITLE}  Upozorenje`
        ),
      ],
    });

    try {
      await targetUser.send({
        embeds: [
          logEmbed(
            `${COMBO.WARN_TITLE}  Dobio/la si upozorenje`,
            [
              `${DARK.CRESCENT} **Razlog:** ${reason}`,
              `${FLOWERS.SAKURA} **Moderator:** ${interaction.user.tag}`,
              `${MAGIC.SPARKLES} **ID:** \`${warn.id}\``,
              `${DARK.STAR} **Ukupno:** ${allWarns.length}`,
            ].join('\n'),
            COLORS.WARNING
          ),
        ],
      });
    } catch { /* DMs disabled */ }

    await sendLog(client, interaction.guild.id,
      logEmbed(
        `${COMBO.WARN_TITLE}  Upozorenje dato`,
        [
          `${FLOWERS.SAKURA} **Korisnik:** ${targetUser.tag} (\`${targetUser.id}\`)`,
          `${DARK.CRESCENT} **Razlog:** ${reason}`,
          `${DARK.STAR} **Moderator:** ${interaction.user.tag}`,
          `${MAGIC.SPARKLES} **Ukupno:** ${allWarns.length}`,
        ].join('\n'),
        COLORS.WARNING
      )
    );
  },
};

export default command;
