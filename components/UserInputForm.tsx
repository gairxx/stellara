
import React, { useState } from 'react';
import type { UserData } from '../types';

interface UserInputFormProps {
  onSubmit: (data: UserData) => void;
}

const UserInputForm: React.FC<UserInputFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dob) {
      setError('Please fill out both your full name and date of birth.');
      return;
    }
    setError('');
    onSubmit({ name, dob });
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl shadow-purple-500/10 border border-slate-700 max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Jane Marie Doe"
            className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
          />
        </div>
        <div>
          <label htmlFor="dob" className="block text-sm font-medium text-slate-300 mb-2">
            Date of Birth
          </label>
          <input
            type="date"
            id="dob"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all appearance-none"
            style={{ colorScheme: 'dark' }}
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-purple-500/30"
        >
          Reveal My Cosmic Path
        </button>
      </form>
    </div>
  );
};

export default UserInputForm;
