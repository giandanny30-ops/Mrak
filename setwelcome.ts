import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client } from 'discord.js';
import { BotCommand } from '../../types';
import { successEmbed, errorEmbed, logEmbed } from '../../utils/embed';
import { sendLog } from '../../utils/log';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../../config';
import { WEAPONS, DARK, FLOWERS, DIVIDERS, COMBO } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Banuje korisnika sa servera')
    .addUserOption((o) => o.setName('korisnik').setDescription('Korisnik koji se banuje').setRequired(true))
    .addStringOption((o) => o.setName('razlog').setDescription('Razlog bana').setRequired(false))
    .addIntegerOption((o) => o.setName('dani').setDescription('Dana poruka za brisanje (0-7)').setMinValue(0).setMaxValue(7).setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction: ChatInputCommandInteraction, client: Client) {
    const target = interaction.options.getMember('korisnik');
    const reason = interaction.options.getString('razlog') ?? 'Nije naveden razlog';
    const days = interaction.options.getInteger('dani') ?? 0;

    if (!target || typeof target === 'string') {
      return interaction.reply({ embeds: [errorEmbed('Korisnik nije pronađen na serveru.')], ephemeral: true });
    }
    if (!interaction.guild) return;

    const targetMember = await interaction.guild.members.fetch(target.user.id).catch(() => null);
    if (!targetMember) return interaction.reply({ embeds: [errorEmbed('Korisnik nije na serveru.')], ephemeral: true });
    if (!targetMember.bannable) {
      return interaction.reply({ embeds: [errorEmbed(`${WEAPONS.SHIELD} Ne mogu da banujem ovog korisnika — provjeri permisije.`)], ephemeral: true });
    }

    await targetMember.ban({ reason, deleteMessageSeconds: days * 86400 });

    await interaction.reply({
      embeds: [
        successEmbed(
          [
            `${DIVIDERS.FLOWERS}`,
            ``,
            `${WEAPONS.HAMMER} **${target.user.tag}** je banovan/a!`,
            `${DARK.CRESCENT} **Razlog:** ${reason}`,
            `${DARK.STAR} **Moderator:** ${interaction.user.tag}`,
          ].join('\n'),
          `${COMBO.BAN_TITLE}  Ban`
        ),
      ],
    });

    await sendLog(client, interaction.guild.id,
      logEmbed(
        `${COMBO.BAN_TITLE}  Korisnik banovan`,
        [
          `${FLOWERS.SAKURA} **Korisnik:** ${target.user.tag} (\`${target.user.id}\`)`,
          `${WEAPONS.HAMMER} **Moderator:** ${interaction.user.tag}`,
          `${DARK.CRESCENT} **Razlog:** ${reason}`,
          `${DARK.STAR} **Dana:** ${days}`,
        ].join('\n'),
        COLORS.ERROR
      )
    );
  },
};

export default command;
