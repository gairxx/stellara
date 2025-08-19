
import React from 'react';

interface NumberCardProps {
  title: string;
  number: number;
  description: string;
}

const NumberCard: React.FC<NumberCardProps> = ({ title, number, description }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg shadow-purple-500/10 border border-slate-700 flex flex-col items-center justify-center transform transition-transform duration-300 hover:scale-105 hover:border-purple-400">
      <h3 className="text-lg font-bold text-purple-300">{title}</h3>
      <p className="text-6xl font-serif font-bold text-yellow-300 my-2">{number}</p>
      <p className="text-slate-400 text-sm">{description}</p>
    </div>
  );
};

export default NumberCard;
