import type { President } from '../data/presidents';

interface Props {
  presidents: President[];
  currentAge: number;
  birthday: Date;
}

export function Stats({ presidents, currentAge }: Props) {
  const parties = new Set(presidents.map((p) => p.party));
  const demCount = presidents.filter((p) => p.party === 'Democratic').length;
  const repCount = presidents.filter((p) => p.party === 'Republican').length;

  const shareText = `I've lived through ${presidents.length} U.S. presidents! Discover yours:`;

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Your Life in Presidents', text: shareText, url });
      } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      alert('Copied to clipboard!');
    }
  };

  return (
    <div className="stats">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{presidents.length}</div>
          <div className="stat-label">Presidents</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{currentAge}</div>
          <div className="stat-label">Years Old</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{parties.size}</div>
          <div className="stat-label">Parties</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {demCount}D / {repCount}R
          </div>
          <div className="stat-label">Dem vs Rep</div>
        </div>
      </div>
      <button className="share-btn" onClick={handleShare}>
        📋 Share: "I've lived through {presidents.length} presidents"
      </button>
    </div>
  );
}
