import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client } from 'discord.js';
import { BotCommand } from '../../types';
import { successEmbed, errorEmbed, logEmbed } from '../../utils/embed';
import { sendLog } from '../../utils/log';
import { COLORS } from '../../config';
import { WEAPONS, DARK, FLOWERS, DIVIDERS, COMBO, UI } from '../../utils/emojis';

const DURATIONS: Record<string, number> = {
  '60s': 60_000, '5m': 300_000, '10m': 600_000, '30m': 1_800_000,
  '1h': 3_600_000, '6h': 21_600_000, '12h': 43_200_000, '1d': 86_400_000, '7d': 604_800_000,
};

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('Stavlja korisnika u timeout (mute)')
    .addUserOption((o) => o.setName('korisnik').setDescription('Korisnik').setRequired(true))
    .addStringOption((o) =>
      o.setName('trajanje').setDescription('Trajanje timeuta').setRequired(true)
        .addChoices(
          { name: '60 sekundi', value: '60s' }, { name: '5 minuta', value: '5m' },
          { name: '10 minuta', value: '10m' }, { name: '30 minuta', value: '30m' },
          { name: '1 sat', value: '1h' }, { name: '6 sati', value: '6h' },
          { name: '12 sati', value: '12h' }, { name: '1 dan', value: '1d' },
          { name: '7 dana', value: '7d' }
        )
    )
    .addStringOption((o) => o.setName('razlog').setDescription('Razlog').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction: ChatInputCommandInteraction, client: Client) {
    const target = interaction.options.getMember('korisnik');
    const duration = interaction.options.getString('trajanje', true);
    const reason = interaction.options.getString('razlog') ?? 'Nije naveden razlog';

    if (!target || typeof target === 'string') {
      return interaction.reply({ embeds: [errorEmbed('Korisnik nije pronađen.')], ephemeral: true });
    }
    if (!interaction.guild) return;

    const targetMember = await interaction.guild.members.fetch(target.user.id).catch(() => null);
    if (!targetMember) return interaction.reply({ embeds: [errorEmbed('Korisnik nije na serveru.')], ephemeral: true });
    if (!targetMember.moderatable) {
      return interaction.reply({ embeds: [errorEmbed(`${WEAPONS.SHIELD} Ne mogu da stavim timeout ovom korisniku.`)], ephemeral: true });
    }

    const ms = DURATIONS[duration] ?? 300_000;
    await targetMember.timeout(ms, reason);

    await interaction.reply({
      embeds: [
        successEmbed(
          [
            `${DIVIDERS.FLOWERS}`,
            ``,
            `${UI.CLOCK} **${target.user.tag}** je dobio/la timeout od **${duration}**!`,
            `${DARK.CRESCENT} **Razlog:** ${reason}`,
            `${DARK.STAR} **Moderator:** ${interaction.user.tag}`,
          ].join('\n'),
          `${COMBO.TIMEOUT_TITLE}  Timeout`
        ),
      ],
    });

    await sendLog(client, interaction.guild.id,
      logEmbed(
        `${COMBO.TIMEOUT_TITLE}  Timeout dat`,
        [
          `${FLOWERS.SAKURA} **Korisnik:** ${target.user.tag} (\`${target.user.id}\`)`,
          `${UI.CLOCK} **Trajanje:** ${duration}`,
          `${WEAPONS.SHIELD} **Moderator:** ${interaction.user.tag}`,
          `${DARK.CRESCENT} **Razlog:** ${reason}`,
        ].join('\n'),
        COLORS.WARNING
      )
    );
  },
};

export default command;
