import { EmbedBuilder, ColorResolvable } from 'discord.js';
import { COLORS, BOT_FOOTER, SERVER_NAME } from '../config';
import { DIVIDERS, DARK, FLOWERS } from './emojis';

function base(color: ColorResolvable): EmbedBuilder {
  return new EmbedBuilder().setColor(color).setTimestamp();
}

export function mrakEmbed(color: ColorResolvable = COLORS.PRIMARY): EmbedBuilder {
  return base(color).setFooter({
    text: `${DARK.CRESCENT} ${BOT_FOOTER} ${DARK.CRESCENT}`,
  });
}

export function successEmbed(description: string, title?: string): EmbedBuilder {
  const embed = base(COLORS.SUCCESS)
    .setDescription(`${description}\n\n${DIVIDERS.LEAF}`)
    .setFooter({ text: `${FLOWERS.SAKURA} ${BOT_FOOTER} ${FLOWERS.SAKURA}` });
  if (title) embed.setTitle(title);
  return embed;
}

export function errorEmbed(description: string, title?: string): EmbedBuilder {
  const embed = base(COLORS.ERROR)
    .setDescription(`${description}\n\n${DIVIDERS.ELEGANT}`)
    .setFooter({ text: `${DARK.CRESCENT} ${BOT_FOOTER}` });
  if (title) embed.setTitle(title);
  return embed;
}

export function infoEmbed(description: string, title?: string): EmbedBuilder {
  const embed = base(COLORS.INFO)
    .setDescription(`${description}\n\n${DIVIDERS.SPARKLE}`)
    .setFooter({ text: `${DARK.STAR2} ${BOT_FOOTER}` });
  if (title) embed.setTitle(title);
  return embed;
}

export function warnEmbedFn(description: string, title?: string): EmbedBuilder {
  const embed = base(COLORS.WARNING)
    .setDescription(`${description}\n\n${DIVIDERS.MOONS}`)
    .setFooter({ text: `${DARK.CRESCENT} ${BOT_FOOTER}` });
  if (title) embed.setTitle(title);
  return embed;
}

export function logEmbed(title: string, description: string, color: ColorResolvable = COLORS.PRIMARY): EmbedBuilder {
  return base(color)
    .setTitle(title)
    .setDescription(`${description}\n\n${DIVIDERS.ELEGANT}`)
    .setFooter({ text: `${DARK.MOON_FULL} ${BOT_FOOTER}` });
}
