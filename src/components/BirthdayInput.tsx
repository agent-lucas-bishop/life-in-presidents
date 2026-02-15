import { useState } from 'react';

interface Props {
  onSubmit: (birthday: string) => void;
}

export function BirthdayInput({ onSubmit }: Props) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value) onSubmit(value);
  };

  return (
    <div className="birthday-input-container">
      <div className="birthday-card">
        <div className="birthday-icon">🏛️</div>
        <h2>When were you born?</h2>
        <p>Enter your birthday to see which presidents have shaped your lifetime.</p>
        <form onSubmit={handleSubmit}>
          <input
            type="date"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            min="1789-04-30"
            className="date-input"
            required
          />
          <button type="submit" className="submit-btn">
            Show My Presidents
          </button>
        </form>
      </div>
    </div>
  );
}
