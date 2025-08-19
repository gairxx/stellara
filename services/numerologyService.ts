
import { letterValues, vowels } from '../constants';
import type { NumerologyReport } from '../types';
import { ZodiacSign } from '../types';

const reduceToSingleDigit = (num: number): number => {
  if (num === 11 || num === 22 || num === 33) {
    return num;
  }
  let sum = num;
  while (sum > 9) {
    sum = sum.toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
    if (sum === 11 || sum === 22 || sum === 33) {
      return sum;
    }
  }
  return sum;
};

const calculateLifePath = (dob: string): number => {
  const [year, month, day] = dob.split('-').map(Number);
  const monthSum = reduceToSingleDigit(month);
  const daySum = reduceToSingleDigit(day);
  const yearSum = reduceToSingleDigit(year.toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0));
  
  const totalSum = monthSum + daySum + yearSum;
  return reduceToSingleDigit(totalSum);
};

const calculateFromName = (name: string, useVowels: boolean | null): number => {
  const lowerCaseName = name.toLowerCase().replace(/[^a-z]/g, '');
  let sum = 0;

  for (const char of lowerCaseName) {
    const isVowel = vowels.includes(char);
    if (useVowels === true && isVowel) {
      sum += letterValues[char];
    } else if (useVowels === false && !isVowel) {
      sum += letterValues[char];
    } else if (useVowels === null) {
      sum += letterValues[char];
    }
  }
  return reduceToSingleDigit(sum);
};

const getZodiacSign = (dob: string): ZodiacSign => {
  const date = new Date(dob);
  // Adjust for timezone offset to get UTC day and month
  const day = date.getUTCDate();
  const month = date.getUTCMonth() + 1;

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return ZodiacSign.Aries;
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return ZodiacSign.Taurus;
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return ZodiacSign.Gemini;
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return ZodiacSign.Cancer;
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return ZodiacSign.Leo;
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return ZodiacSign.Virgo;
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return ZodiacSign.Libra;
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return ZodiacSign.Scorpio;
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return ZodiacSign.Sagittarius;
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return ZodiacSign.Capricorn;
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return ZodiacSign.Aquarius;
  return ZodiacSign.Pisces;
};


export const calculateNumerologyReport = (name: string, dob: string): NumerologyReport => {
  return {
    numbers: {
      lifePath: calculateLifePath(dob),
      destiny: calculateFromName(name, null), // All letters
      soulUrge: calculateFromName(name, true), // Vowels only
    },
    zodiacSign: getZodiacSign(dob),
  };
};
