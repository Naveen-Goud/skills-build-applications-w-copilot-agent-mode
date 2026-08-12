import { useEffect, useState } from 'react';

const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }

  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    if (hostname.includes('.app.github.dev')) {
      return `https://${hostname.replace('-5173', '-8000')}`;
    }
  }

  return 'http://localhost:8000';
};

const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME?.trim() || 'example'}-8000.app.github.dev/api/leaderboard`;
const finalApiUrl = import.meta.env.VITE_CODESPACE_NAME?.trim() ? codespaceApiUrl : `${getApiBaseUrl()}/api/activities`;

const normalizeRecords = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
};

function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    fetch(finalApiUrl, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        const normalized = normalizeRecords(data);
        const totals = normalized.reduce((accumulator, activity) => {
          const key = activity.studentName || 'Unknown';
          accumulator[key] = (accumulator[key] || 0) + (activity.points || 0);
          return accumulator;
        }, {});

        const ranked = Object.entries(totals)
          .map(([name, points]) => ({ name, points }))
          .sort((first, second) => second.points - first.points);

        setLeaderboard(ranked);
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Unable to load leaderboard');
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-uppercase text-success fw-semibold mb-1">Leaderboard</p>
          <h2 className="mb-0">Top performers</h2>
        </div>
        <span className="badge bg-dark text-light px-3 py-2">{leaderboard.length} ranked</span>
      </div>

      {loading ? (
        <div className="alert alert-light border">Loading leaderboard...</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <div className="list-group">
          {leaderboard.map((entry, index) => (
            <div className="list-group-item d-flex justify-content-between align-items-center" key={`${entry.name}-${index}`}>
              <div>
                <span className="badge bg-dark me-2">#{index + 1}</span>
                {entry.name}
              </div>
              <strong>{entry.points} pts</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Leaderboard;
