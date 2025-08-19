
export interface UserData {
  name: string;
  dob: string; 
}

export interface NumerologyNumbers {
  lifePath: number;
  destiny: number;
  soulUrge: number;
}

export enum ZodiacSign {
  Aries = 'Aries',
  Taurus = 'Taurus',
  Gemini = 'Gemini',
  Cancer = 'Cancer',
  Leo = 'Leo',
  Virgo = 'Virgo',
  Libra = 'Libra',
  Scorpio = 'Scorpio',
  Sagittarius = 'Sagittarius',
  Capricorn = 'Capricorn',
  Aquarius = 'Aquarius',
  Pisces = 'Pisces'
}

export interface NumerologyReport {
  numbers: NumerologyNumbers;
  zodiacSign: ZodiacSign;
}
