
import React from 'react';

interface ReadingCardProps {
  title: string;
  content: string;
  onPlay: () => void;
  isPlaying: boolean;
}

const SpeakerIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.108 12 5v14c0 .892-1.077 1.337-1.707.707L5.586 15z" />
  </svg>
);

const StopIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
    <rect x="6" y="6" width="12" height="12" rx="2" />
  </svg>
);


const ReadingCard: React.FC<ReadingCardProps> = ({ title, content, onPlay, isPlaying }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg shadow-purple-500/10 border border-slate-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-serif font-bold text-yellow-300">{title}</h3>
        <button
          onClick={onPlay}
          aria-label={isPlaying ? 'Stop reading aloud' : 'Listen to reading'}
          className="p-2 rounded-full text-slate-400 hover:text-purple-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          {isPlaying ? <StopIcon /> : <SpeakerIcon />}
        </button>
      </div>
      <div className="prose prose-invert prose-p:text-slate-300 whitespace-pre-wrap font-light">
          {content.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4 last:mb-0">{paragraph}</p>
          ))}
      </div>
    </div>
  );
};

export default ReadingCard;
