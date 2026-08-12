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

const codespaceApiUrl = `https://${import.meta.env.VITE_CODESPACE_NAME?.trim() || 'example'}-8000.app.github.dev/api/activities`;
const finalApiUrl = import.meta.env.VITE_CODESPACE_NAME?.trim() ? codespaceApiUrl : `${getApiBaseUrl()}/api/activities`;

const normalizeRecords = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.results)) return payload.results;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
};

function Activities() {
  const [activities, setActivities] = useState([]);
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
      .then((data) => setActivities(normalizeRecords(data)))
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Unable to load activities');
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-uppercase text-success fw-semibold mb-1">Activities</p>
          <h2 className="mb-0">Workout log</h2>
        </div>
        <span className="badge bg-dark text-light px-3 py-2">{activities.length} entries</span>
      </div>

      {loading ? (
        <div className="alert alert-light border">Loading activities...</div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <div className="list-group">
          {activities.map((activity) => (
            <div className="list-group-item" key={activity._id || `${activity.studentName}-${activity.date}`}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="mb-1">{activity.studentName}</h5>
                  <p className="mb-1 text-secondary">{activity.activityType}</p>
                  <small className="text-muted">{new Date(activity.date || Date.now()).toLocaleDateString()}</small>
                </div>
                <span className="badge bg-success">{activity.points ?? 0} pts</span>
              </div>
              <small className="text-muted">Duration: {activity.durationMinutes ?? 0} minutes</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Activities;
