import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client } from 'discord.js';
import { BotCommand } from '../../types';
import { successEmbed, errorEmbed, logEmbed } from '../../utils/embed';
import { sendLog } from '../../utils/log';
import { COLORS, EMOJIS } from '../../config';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('untimeout')
    .setDescription('Uklanja timeout korisniku')
    .addUserOption((o) => o.setName('korisnik').setDescription('Korisnik').setRequired(true))
    .addStringOption((o) => o.setName('razlog').setDescription('Razlog').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction: ChatInputCommandInteraction, client: Client) {
    const target = interaction.options.getMember('korisnik');
    const reason = interaction.options.getString('razlog') ?? 'Timeout uklonjen od strane moderatora';

    if (!target || typeof target === 'string') {
      return interaction.reply({ embeds: [errorEmbed('Korisnik nije pronađen.')], ephemeral: true });
    }

    if (!interaction.guild) return;
    const targetMember = await interaction.guild.members.fetch(target.user.id).catch(() => null);
    if (!targetMember) return interaction.reply({ embeds: [errorEmbed('Korisnik nije na serveru.')], ephemeral: true });

    await targetMember.timeout(null, reason);

    await interaction.reply({
      embeds: [
        successEmbed(
          `${EMOJIS.UNMUTE} **${target.user.tag}** je slobodan/na — timeout uklonjen!`,
          `${EMOJIS.UNMUTE} Untimeout`
        ),
      ],
    });

    await sendLog(
      client,
      interaction.guild.id,
      logEmbed(
        `${EMOJIS.UNMUTE} Timeout uklonjen`,
        `**Korisnik:** ${target.user.tag} (\`${target.user.id}\`)\n**Moderator:** ${interaction.user.tag}\n**Razlog:** ${reason}`,
        COLORS.SUCCESS
      )
    );
  },
};

export default command;
