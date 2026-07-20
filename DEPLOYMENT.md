import {
  ChatInputCommandInteraction, SlashCommandBuilder,
  EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle,
} from 'discord.js';
import { BotCommand } from '../../types';
import { getMarriage, deleteMarriage } from '../../utils/storage';
import { COLORS } from '../../config';
import { HEARTS, FLOWERS, DARK, DIVIDERS } from '../../utils/emojis';

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('raskid')
    .setDescription('💔 Zatraži razvod'),

  async execute(interaction: ChatInputCommandInteraction) {
    const user    = interaction.user;
    const marriage = getMarriage(user.id);

    if (!marriage) {
      const embed = new EmbedBuilder()
        .setColor(COLORS.ERROR)
        .setTitle(`${HEARTS.BROKEN} Nisi u braku`)
        .setThumbnail('https://img.icons8.com/fluency/96/broken-heart.png')
        .setDescription(`${DARK.CRESCENT} Nisi u braku, nema šta da raskinuš!`)
        .setFooter({ text: '🌙 Mrak™ Brak sistem' });
      return interaction.reply({ embeds: [embed], ephemeral: true });
    }

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
      new ButtonBuilder()
        .setCustomId(`raskid_potvrdi_${user.id}`)
        .setLabel('💔 Potvrdi raskid')
        .setStyle(ButtonStyle.Danger),
      new ButtonBuilder()
        .setCustomId(`raskid_otkazi_${user.id}`)
        .setLabel('💜 Odustani')
        .setStyle(ButtonStyle.Secondary),
    );

    const diffMs = Date.now() - marriage.marriedAt;
    const days   = Math.floor(diffMs / 86_400_000);

    const embed = new EmbedBuilder()
      .setColor(COLORS.ERROR)
      .setTitle(`${HEARTS.BROKEN} Raskid braka`)
      .setThumbnail('https://img.icons8.com/fluency/96/broken-heart.png')
      .setImage('https://img.icons8.com/fluency/128/broken-heart.png')
      .setDescription(
        `${DIVIDERS.STARS}\n\n` +
        `${HEARTS.BROKEN} Da li si sigurno/sigurna da želiš raskinuti brak?\n\n` +
        `${DARK.CRESCENT} Partner: <@${marriage.partnerId}>\n` +
        `⏳ U braku ste bili **${days} dana**\n\n` +
        `${DIVIDERS.DARK}`
      )
      .setFooter({ text: '🌙 Mrak™ • Ova radnja je nepovratna!' })
      .setTimestamp();

    return interaction.reply({ embeds: [embed], components: [row] });
  },
};

export default command;
