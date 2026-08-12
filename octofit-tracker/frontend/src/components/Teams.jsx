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

const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME?.trim() || 'example'}-8000.app.github.dev/api/teams`;
const finalApiUrl = import.meta.env.VITE_CODESPACE_NAME?.trim() ? codespaceApiUrl : `${getApiBaseUrl()}/api/teams`;

const normalizeRecords = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
};

function Teams() {
  const [teams, setTeams] = useState([]);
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
      .then((data) => setTeams(normalizeRecords(data)))
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Unable to load teams');
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-uppercase text-success fw-semibold mb-1">Teams</p>
          <h2 className="mb-0">Competition groups</h2>
        </div>
        <span className="badge bg-dark text-light px-3 py-2">{teams.length} teams</span>
      </div>

      {loading ? (
        <div className="alert alert-light border">Loading teams...</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <div className="row g-3">
          {teams.map((team) => (
            <div className="col-md-6" key={team._id || team.name}>
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="mb-0">{team.name}</h5>
                    <span className="badge bg-warning text-dark">{team.points ?? 0} pts</span>
                  </div>
                  <p className="text-secondary mb-2">Coach: {team.coach || 'TBA'}</p>
                  <small className="text-muted">Members: {team.members?.length ?? 0}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Teams;
