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

const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME?.trim() || 'example'}-8000.app.github.dev/api/users`;
const finalApiUrl = import.meta.env.VITE_CODESPACE_NAME?.trim() ? codespaceApiUrl : `${getApiBaseUrl()}/api/users`;

const normalizeRecords = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
};

function Users() {
  const [users, setUsers] = useState([]);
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
      .then((data) => setUsers(normalizeRecords(data)))
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Unable to load users');
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-uppercase text-success fw-semibold mb-1">Users</p>
          <h2 className="mb-0">Student profiles</h2>
        </div>
        <span className="badge bg-dark text-light px-3 py-2">{users.length} tracked</span>
      </div>

      {loading ? (
        <div className="alert alert-light border">Loading users...</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <div className="row g-3">
          {users.map((user) => (
            <div className="col-md-6 col-xl-4" key={user._id || user.email || user.name}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="mb-0">{user.name}</h5>
                    <span className="badge bg-success-subtle text-success">{user.fitnessLevel || 'Beginner'}</span>
                  </div>
                  <p className="text-muted mb-1">{user.email}</p>
                  <p className="mb-2">Grade: {user.grade || 'N/A'} · Team: {user.team || 'Unassigned'}</p>
                  <small className="text-secondary">Daily goal: {user.dailyGoal ?? 30} minutes</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Users;
