
import React, { useState, useCallback } from 'react';
import type { UserData, NumerologyReport, ZodiacSign } from './types';
import UserInputForm from './components/UserInputForm';
import Dashboard from './components/Dashboard';
import Loader from './components/Loader';
import { calculateNumerologyReport } from './services/numerologyService';
import { generateDailyHoroscope, generateDailyNumerologyReading } from './services/geminiService';

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [numerologyReport, setNumerologyReport] = useState<NumerologyReport | null>(null);
  const [dailyHoroscope, setDailyHoroscope] = useState<string>('');
  const [dailyNumerology, setDailyNumerology] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = useCallback(async (data: UserData) => {
    setIsLoading(true);
    setError(null);
    setUserData(data);

    try {
      const report = calculateNumerologyReport(data.name, data.dob);
      setNumerologyReport(report);

      const [horoscope, numerologyReading] = await Promise.all([
        generateDailyHoroscope(report.zodiacSign),
        generateDailyNumerologyReading(report.numbers)
      ]);

      setDailyHoroscope(horoscope);
      setDailyNumerology(numerologyReading);

    } catch (err) {
      console.error(err);
      setError('Failed to generate readings. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = () => {
    setUserData(null);
    setNumerologyReport(null);
    setDailyHoroscope('');
    setDailyNumerology('');
    setError(null);
  };
  
  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }
    if (error) {
      return (
          <div className="text-center text-red-400 p-8">
              <p className="text-xl mb-4">{error}</p>
              <button
                  onClick={handleReset}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
              >
                  Try Again
              </button>
          </div>
      );
    }
    if (numerologyReport && userData) {
      return (
          <Dashboard 
              name={userData.name}
              report={numerologyReport}
              horoscope={dailyHoroscope}
              numerologyReading={dailyNumerology}
              onReset={handleReset}
          />
      );
    }
    return <UserInputForm onSubmit={handleFormSubmit} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-900 text-slate-100 flex flex-col items-center justify-center p-4">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-yellow-300 drop-shadow-lg">
            Celestial Compass
        </h1>
        <p className="text-slate-300 text-lg mt-2">Your Daily Guide to the Stars and Numbers</p>
      </header>
      <main className="w-full max-w-5xl">
        {renderContent()}
      </main>
      <footer className="text-center mt-8 text-slate-500 text-sm">
        <p>Powered by Gemini. For entertainment purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
