import { useState, useEffect } from 'react';
import { BirthdayInput } from './components/BirthdayInput';
import { Timeline } from './components/Timeline';
import { Stats } from './components/Stats';
import { Header } from './components/Header';
import { presidents } from './data/presidents';
import { parseDate, getAgeAt } from './utils/dateUtils';
import './App.css';

function getPresidentsForLifetime(birthday: Date) {
  const now = new Date();
  return presidents.filter((p) => {
    const start = parseDate(p.startDate);
    const end = p.endDate ? parseDate(p.endDate) : now;
    return end >= birthday && start <= now;
  });
}

function App() {
  const [birthday, setBirthday] = useState<string | null>(() => {
    return localStorage.getItem('presidents-birthday');
  });

  useEffect(() => {
    if (birthday) {
      localStorage.setItem('presidents-birthday', birthday);
    }
  }, [birthday]);

  const birthdayDate = birthday ? parseDate(birthday) : null;
  const myPresidents = birthdayDate ? getPresidentsForLifetime(birthdayDate) : [];

  const birthPresident = birthdayDate
    ? presidents.find((p) => {
        const start = parseDate(p.startDate);
        const end = p.endDate ? parseDate(p.endDate) : new Date();
        return birthdayDate >= start && birthdayDate <= end;
      })
    : null;

  const currentAge = birthdayDate ? getAgeAt(birthdayDate, new Date()) : 0;

  const handleReset = () => {
    setBirthday(null);
    localStorage.removeItem('presidents-birthday');
  };

  return (
    <div className="app">
      <Header />
      {!birthday ? (
        <BirthdayInput onSubmit={setBirthday} />
      ) : (
        <div className="content">
          <div className="birth-banner">
            <button className="reset-btn" onClick={handleReset}>
              Change Birthday
            </button>
            {birthPresident && (
              <p className="birth-note">
                You were born during <strong>{birthPresident.name}</strong>'s presidency
              </p>
            )}
          </div>
          <Stats
            presidents={myPresidents}
            currentAge={currentAge}
            birthday={birthdayDate!}
          />
          <Timeline
            presidents={myPresidents}
            birthday={birthdayDate!}
          />
          <footer className="footer">
            <p>Your Life in Presidents — A timeline of American history through your eyes</p>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;
