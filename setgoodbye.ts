import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client } from 'discord.js';
import { BotCommand } from '../../types';
import { successEmbed, errorEmbed, logEmbed } from '../../utils/embed';
import { sendLog } from '../../utils/log';
import { COLORS } from '../../config';
import { WEAPONS, DARK, FLOWERS, DIVIDERS, COMBO } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kickuje korisnika sa servera')
    .addUserOption((o) => o.setName('korisnik').setDescription('Korisnik koji se kickuje').setRequired(true))
    .addStringOption((o) => o.setName('razlog').setDescription('Razlog kicka').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  async execute(interaction: ChatInputCommandInteraction, client: Client) {
    const target = interaction.options.getMember('korisnik');
    const reason = interaction.options.getString('razlog') ?? 'Nije naveden razlog';

    if (!target || typeof target === 'string') {
      return interaction.reply({ embeds: [errorEmbed('Korisnik nije pronađen.')], ephemeral: true });
    }
    if (!interaction.guild) return;

    const targetMember = await interaction.guild.members.fetch(target.user.id).catch(() => null);
    if (!targetMember) return interaction.reply({ embeds: [errorEmbed('Korisnik nije na serveru.')], ephemeral: true });
    if (!targetMember.kickable) {
      return interaction.reply({ embeds: [errorEmbed(`${WEAPONS.SHIELD} Ne mogu da kickujem ovog korisnika.`)], ephemeral: true });
    }

    await targetMember.kick(reason);

    await interaction.reply({
      embeds: [
        successEmbed(
          [
            `${DIVIDERS.FLOWERS}`,
            ``,
            `${WEAPONS.DAGGER} **${target.user.tag}** je kickovan/a!`,
            `${DARK.CRESCENT} **Razlog:** ${reason}`,
            `${DARK.STAR} **Moderator:** ${interaction.user.tag}`,
          ].join('\n'),
          `${COMBO.KICK_TITLE}  Kick`
        ),
      ],
    });

    await sendLog(client, interaction.guild.id,
      logEmbed(
        `${COMBO.KICK_TITLE}  Korisnik kickovan`,
        [
          `${FLOWERS.SAKURA} **Korisnik:** ${target.user.tag} (\`${target.user.id}\`)`,
          `${WEAPONS.DAGGER} **Moderator:** ${interaction.user.tag}`,
          `${DARK.CRESCENT} **Razlog:** ${reason}`,
        ].join('\n'),
        COLORS.WARNING
      )
    );
  },
};

export default command;
