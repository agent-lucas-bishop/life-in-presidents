export function parseDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function getAgeAt(birthday: Date, date: Date): number {
  let age = date.getFullYear() - birthday.getFullYear();
  const monthDiff = date.getMonth() - birthday.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && date.getDate() < birthday.getDate())) {
    age--;
  }
  return age;
}

export function getAgeAtYear(birthday: Date, year: number): number {
  return getAgeAt(birthday, new Date(year, 6, 1)); // mid-year approximation
}

export function formatDateRange(start: string, end: string | null): string {
  const s = start.slice(0, 4);
  const e = end ? end.slice(0, 4) : 'Present';
  return `${s}–${e}`;
}

export function getPartyColor(party: string): string {
  switch (party) {
    case 'Democratic': return '#1a3a6b';
    case 'Republican': return '#8b1a1a';
    case 'Whig': return '#c5922e';
    case 'Federalist': return '#4a3728';
    case 'Democratic-Republican': return '#5c4a8a';
    case 'National Union': return '#5a5a5a';
    default: return '#2c4a2c';
  }
}

export function getPartyLightColor(party: string): string {
  switch (party) {
    case 'Democratic': return '#dbe6f5';
    case 'Republican': return '#f5dbdb';
    case 'Whig': return '#faf0d4';
    case 'Federalist': return '#e8ddd4';
    case 'Democratic-Republican': return '#e8e0f5';
    case 'National Union': return '#e0e0e0';
    default: return '#d4e8d4';
  }
}
