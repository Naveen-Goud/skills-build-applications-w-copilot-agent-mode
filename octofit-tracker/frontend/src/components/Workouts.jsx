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

const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME?.trim() || 'example'}-8000.app.github.dev/api/workouts`;
const finalApiUrl = import.meta.env.VITE_CODESPACE_NAME?.trim() ? codespaceApiUrl : `${getApiBaseUrl()}/api/workouts`;

const normalizeRecords = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
};

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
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
      .then((data) => setWorkouts(normalizeRecords(data)))
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Unable to load workouts');
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-uppercase text-success fw-semibold mb-1">Workouts</p>
          <h2 className="mb-0">Suggested plans</h2>
        </div>
        <span className="badge bg-dark text-light px-3 py-2">{workouts.length} options</span>
      </div>

      {loading ? (
        <div className="alert alert-light border">Loading workouts...</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <div className="row g-3">
          {workouts.map((workout) => (
            <div className="col-md-6" key={workout._id || workout.name}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="mb-0">{workout.name || 'Workout plan'}</h5>
                    <span className="badge bg-info text-dark">{workout.level || 'All levels'}</span>
                  </div>
                  <p className="text-secondary mb-2">{workout.description || 'Build strength and endurance with this plan.'}</p>
                  <small className="text-muted">Duration: {workout.duration || 30} min</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Workouts;
