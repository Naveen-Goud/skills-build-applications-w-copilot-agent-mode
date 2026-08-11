import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'

const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }

  return 'http://localhost:8000';
};

function Home() {
  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0 bg-light rounded-4">
        <div className="card-body p-5">
          <span className="badge bg-success mb-3 px-3 py-2">OctoFit Tracker</span>
          <h1 className="display-5 fw-bold text-dark mb-3">Build healthy habits together</h1>
          <p className="lead text-secondary mb-4">
            Track workouts, support your team, and turn fitness into a fun daily challenge.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <button className="btn btn-success btn-lg">View leaderboard</button>
            <button className="btn btn-outline-success btn-lg">Log activity</button>
          </div>
          <div className="mt-4 small text-muted">API base: {getApiBaseUrl()}</div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold">OctoFit</span>
          <div className="navbar-nav ms-auto">
            <NavLink className="nav-link" to="/">Home</NavLink>
            <NavLink className="nav-link" to="/leaderboard">Leaderboard</NavLink>
            <NavLink className="nav-link" to="/workouts">Workouts</NavLink>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/leaderboard" element={<div className="container py-5"><h2>Leaderboard</h2><p className="text-secondary">Friendly competition is on the way.</p></div>} />
        <Route path="/workouts" element={<div className="container py-5"><h2>Workouts</h2><p className="text-secondary">Personalized challenges will appear here.</p></div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
