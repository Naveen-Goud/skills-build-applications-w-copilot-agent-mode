import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Users from './components/Users.jsx';
import Activities from './components/Activities.jsx';
import Teams from './components/Teams.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Workouts from './components/Workouts.jsx';
import './App.css';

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

function Home() {
  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 bg-light rounded-4 p-4">
        <div className="card-body p-4">
          <span className="badge bg-success mb-3 px-3 py-2">OctoFit Tracker</span>
          <h1 className="display-5 fw-bold text-dark mb-3">Build healthy habits together</h1>
          <p className="lead text-secondary mb-4">
            Track workouts, support your team, and turn fitness into a fun daily challenge.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <NavLink className="btn btn-success btn-lg" to="/leaderboard">View leaderboard</NavLink>
            <NavLink className="btn btn-outline-success btn-lg" to="/activities">Log activity</NavLink>
          </div>
          <div className="mt-4 small text-muted">
            API base: {getApiBaseUrl()}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold">OctoFit</span>
          <div className="navbar-nav ms-auto d-flex flex-row gap-3">
            <NavLink className="nav-link" to="/">Home</NavLink>
            <NavLink className="nav-link" to="/users">Users</NavLink>
            <NavLink className="nav-link" to="/activities">Activities</NavLink>
            <NavLink className="nav-link" to="/teams">Teams</NavLink>
            <NavLink className="nav-link" to="/leaderboard">Leaderboard</NavLink>
            <NavLink className="nav-link" to="/workouts">Workouts</NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/workouts" element={<Workouts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
