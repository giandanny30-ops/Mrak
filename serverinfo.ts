import { SlashCommandBuilder, PermissionFlagsBits, ChatInputCommandInteraction, Client, TextChannel } from 'discord.js';
import { BotCommand } from '../../types';
import { successEmbed, errorEmbed, logEmbed } from '../../utils/embed';
import { sendLog } from '../../utils/log';
import { COLORS } from '../../config';
import { DARK, FLOWERS, DIVIDERS, UI, COMBO } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Briše poruke iz kanala')
    .addIntegerOption((o) =>
      o.setName('broj').setDescription('Broj poruka (1-100)').setRequired(true).setMinValue(1).setMaxValue(100)
    )
    .addUserOption((o) => o.setName('korisnik').setDescription('Briši samo poruke od korisnika').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction: ChatInputCommandInteraction, client: Client) {
    const amount = interaction.options.getInteger('broj', true);
    const targetUser = interaction.options.getUser('korisnik');
    if (!interaction.channel || !interaction.guild) return;

    await interaction.deferReply({ ephemeral: true });

    try {
      let messages = await interaction.channel.messages.fetch({ limit: 100 });
      if (targetUser) messages = messages.filter((m) => m.author.id === targetUser.id);
      const toDelete = [...messages.values()].slice(0, amount);
      const deleted = await (interaction.channel as TextChannel).bulkDelete(toDelete, true);

      await interaction.editReply({
        embeds: [
          successEmbed(
            [
              `${DIVIDERS.FLOWERS}`,
              ``,
              `${UI.SEARCH} Obrisano **${deleted.size}** poruka${targetUser ? ` od **${targetUser.tag}**` : ''}!`,
              `${DARK.CRESCENT} Kanal: ${interaction.channel.toString()}`,
              `${FLOWERS.SAKURA} Moderator: ${interaction.user.tag}`,
            ].join('\n'),
            `${COMBO.LOG_TITLE}  Clear`
          ),
        ],
      });

      await sendLog(client, interaction.guild.id,
        logEmbed(
          `${COMBO.LOG_TITLE}  Poruke obrisane`,
          [
            `${UI.SEARCH} **Kanal:** ${interaction.channel.toString()}`,
            `${DARK.STAR} **Broj:** ${deleted.size}`,
            `${FLOWERS.SAKURA} **Moderator:** ${interaction.user.tag}`,
            `${DARK.CRESCENT} **Filtar:** ${targetUser?.tag ?? 'Sve poruke'}`,
          ].join('\n'),
          COLORS.INFO
        )
      );
    } catch {
      await interaction.editReply({
        embeds: [errorEmbed('Nije moguće obrisati poruke starije od 14 dana.')],
      });
    }
  },
};

export default command;
