import type { President } from '../data/presidents';
import { getAgeAtYear, formatDateRange, getPartyColor, getPartyLightColor, parseDate, getAgeAt } from '../utils/dateUtils';

interface Props {
  presidents: President[];
  birthday: Date;
}

export function Timeline({ presidents, birthday }: Props) {
  const now = new Date();
  const currentPresidentIndex = presidents.length - 1;

  return (
    <div className="timeline">
      <div className="timeline-line" />
      {presidents.map((p, i) => {
        const isCurrent = i === currentPresidentIndex && !p.endDate;
        const isBirthPresident = (() => {
          const start = parseDate(p.startDate);
          const end = p.endDate ? parseDate(p.endDate) : now;
          return birthday >= start && birthday <= end;
        })();

        const startAge = getAgeAt(birthday, parseDate(p.startDate));
        const endAge = p.endDate ? getAgeAt(birthday, parseDate(p.endDate)) : getAgeAt(birthday, now);
        const ageRange = startAge === endAge ? `age ${Math.max(0, startAge)}` : `ages ${Math.max(0, startAge)}–${endAge}`;

        const relevantEvents = p.events.filter((e) => {
          const eventDate = new Date(e.year, 6, 1);
          return eventDate >= birthday && eventDate <= now;
        });

        const partyColor = getPartyColor(p.party);
        const partyLight = getPartyLightColor(p.party);

        return (
          <div
            key={`${p.name}-${p.startDate}`}
            className={`timeline-card ${isCurrent ? 'current' : ''} ${isBirthPresident ? 'birth' : ''}`}
            style={{ '--party-color': partyColor, '--party-light': partyLight } as React.CSSProperties}
          >
            <div className="timeline-dot" style={{ background: partyColor }} />
            <div className="card-header">
              <div className="card-initials" style={{ background: partyColor }}>
                {p.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="card-title">
                <h3>{p.name}</h3>
                <div className="card-meta">
                  <span className="party-badge" style={{ background: partyLight, color: partyColor }}>
                    {p.party}
                  </span>
                  <span className="date-range">{formatDateRange(p.startDate, p.endDate)}</span>
                </div>
              </div>
              {isCurrent && <span className="current-badge">Current</span>}
            </div>

            {isBirthPresident && (
              <div className="birth-highlight">
                ★ You were born during this presidency
              </div>
            )}

            <div className="age-range">You were {ageRange}</div>

            {relevantEvents.length > 0 && (
              <ul className="events">
                {relevantEvents.map((e, j) => (
                  <li key={j}>
                    <span className="event-age">Age {Math.max(0, getAgeAtYear(birthday, e.year))}</span>
                    <span className="event-desc">{e.description}</span>
                    <span className="event-year">{e.year}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
