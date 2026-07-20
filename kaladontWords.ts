import { SlashCommandBuilder, ChatInputCommandInteraction, Client, EmbedBuilder } from 'discord.js';
import { BotCommand } from '../../types';
import { COLORS, SERVER_NAME, BOT_VERSION } from '../../config';
import { DARK, FLOWERS, MAGIC, DIVIDERS, NATURE } from '../../utils/emojis';

const ANSWERS = {
  positive: [
    `${DARK.STARS} Da, sigurno!`,
    `${FLOWERS.SAKURA} Svakako! ${DARK.CRESCENT}`,
    `${MAGIC.SPARKLES} Bez sumnje!`,
    `${DARK.STAR2} Da, definitivno.`,
    `${NATURE.LEAF} Možeš računati na to!`,
    `${DARK.MOON_FULL} Znaci da — DA!`,
    `${FLOWERS.HIBISCUS} Izgleda veoma dobro!`,
  ],
  neutral: [
    `${DARK.CRESCENT} Teško je reći sada...`,
    `${MAGIC.CRYSTAL_BALL} Fokusiraj se i pitaj ponovo.`,
    `${DARK.MOON_HALF} Nije predvidljivo.`,
    `${NATURE.LEAVES} Odgovor je nejasan.`,
    `${DARK.CRESCENT} Bolje da ne pitaš sada.`,
  ],
  negative: [
    `${DARK.MOON_NEW} Ne, vjerovatno ne.`,
    `${DARK.SHADOW} Moji izvori kažu ne.`,
    `${DARK.CRESCENT} Ne izgleda dobro.`,
    `${DARK.MOON_WANING} Sumnjam u to.`,
    `${DARK.MOON_NEW} Sigurno ne.`,
  ],
};

function getAnswer(): { text: string; color: number; category: string } {
  const roll = Math.random();
  if (roll < 0.5) {
    const text = ANSWERS.positive[Math.floor(Math.random() * ANSWERS.positive.length)];
    return { text, color: COLORS.SUCCESS, category: `${MAGIC.SPARKLES} Pozitivno` };
  } else if (roll < 0.75) {
    const text = ANSWERS.neutral[Math.floor(Math.random() * ANSWERS.neutral.length)];
    return { text, color: COLORS.WARNING, category: `${DARK.CRESCENT} Neutralno` };
  } else {
    const text = ANSWERS.negative[Math.floor(Math.random() * ANSWERS.negative.length)];
    return { text, color: COLORS.ERROR, category: `${DARK.MOON_NEW} Negativno` };
  }
}

const command: BotCommand = {
  data: new SlashCommandBuilder()
    .setName('8ball')
    .setDescription('Pitaj magičnu kuglu')
    .addStringOption((o) => o.setName('pitanje').setDescription('Tvoje pitanje').setRequired(true)),

  async execute(interaction: ChatInputCommandInteraction) {
    const question = interaction.options.getString('pitanje', true);
    const answer = getAnswer();

    const embed = new EmbedBuilder()
      .setColor(answer.color)
      .setTitle(`${MAGIC.CRYSTAL_BALL} ${DARK.CRESCENT} Magična Kugla ${DARK.CRESCENT}`)
      .setDescription(
        [
          `${DIVIDERS.MOONS}`,
          ``,
          `${DARK.STAR} **Pitanje:**`,
          `> ${question}`,
          ``,
          `${DIVIDERS.ELEGANT}`,
          ``,
          `${MAGIC.CRYSTAL_BALL} **Odgovor (${answer.category}):**`,
          `> ${answer.text}`,
          ``,
          `${DIVIDERS.MOONS}`,
        ].join('\n')
      )
      .setFooter({
        text: `${DARK.MOON_FULL} Pitao/la ${interaction.user.tag} | ${SERVER_NAME} • ${BOT_VERSION}`,
      })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  },
};

export default command;
