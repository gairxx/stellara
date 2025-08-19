
import React, { useState, useEffect } from 'react';
import type { NumerologyReport } from '../types';
import NumberCard from './NumberCard';
import ReadingCard from './ReadingCard';
import ZodiacIcon from './icons/ZodiacIcon';

interface DashboardProps {
  name: string;
  report: NumerologyReport;
  horoscope: string;
  numerologyReading: string;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ name, report, horoscope, numerologyReading, onReset }) => {
  const { numbers, zodiacSign } = report;
  const [nowPlaying, setNowPlaying] = useState<'numerology' | 'horoscope' | null>(null);

  useEffect(() => {
    // Cleanup function to stop speech synthesis when the component unmounts
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const handlePlayAudio = (type: 'numerology' | 'horoscope', content: string) => {
    // If the user clicks the button for the audio that's already playing, stop it.
    if (nowPlaying === type) {
      window.speechSynthesis.cancel();
      setNowPlaying(null);
      return;
    }
    
    // If another audio is playing, stop it before starting the new one.
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(content);
    const voices = window.speechSynthesis.getVoices();
    
    // Attempt to select a higher-quality, more natural-sounding voice
    utterance.voice = voices.find(voice => voice.name === 'Google US English') ||
                      voices.find(voice => voice.lang.startsWith('en-US')) ||
                      voices[0]; // Fallback to the first available voice
    
    utterance.pitch = 1;
    utterance.rate = 1;

    utterance.onstart = () => {
      setNowPlaying(type);
    };

    utterance.onend = () => {
      setNowPlaying(null);
    };
    
    utterance.onerror = (event) => {
      console.error('SpeechSynthesis Error:', event.error);
      setNowPlaying(null);
    };

    window.speechSynthesis.speak(utterance);
  };


  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center p-6 bg-slate-800/30 rounded-xl border border-slate-700">
        <h2 className="text-3xl font-serif text-slate-100">{name}</h2>
        <div className="flex items-center justify-center space-x-3 mt-2 text-xl text-purple-300">
            <ZodiacIcon sign={zodiacSign} className="w-8 h-8" />
            <span className="font-semibold">{zodiacSign}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <NumberCard title="Life Path" number={numbers.lifePath} description="Your life's journey and purpose."/>
        <NumberCard title="Destiny" number={numbers.destiny} description="Your talents and potential."/>
        <NumberCard title="Soul Urge" number={numbers.soulUrge} description="Your inner desires and motivations."/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ReadingCard 
          title="Daily Numerology" 
          content={numerologyReading}
          onPlay={() => handlePlayAudio('numerology', numerologyReading)}
          isPlaying={nowPlaying === 'numerology'}
        />
        <ReadingCard 
          title="Daily Horoscope" 
          content={horoscope}
          onPlay={() => handlePlayAudio('horoscope', horoscope)}
          isPlaying={nowPlaying === 'horoscope'}
        />
      </div>

      <div className="text-center mt-8">
        <button
          onClick={onReset}
          className="bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold py-2 px-6 rounded-lg transition-colors"
        >
          Calculate for Someone Else
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
