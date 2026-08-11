import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './App.css'

function Home() {
  return (
    <div className="container py-5">
      <div className="card shadow-sm border-0">
        <div className="card-body p-5">
          <span className="badge bg-primary mb-3">OctoFit Tracker</span>
          <h1 className="display-5 fw-bold">Welcome to your fitness hub</h1>
          <p className="lead text-muted">
            Track workouts, monitor team progress, and stay motivated with your goals.
          </p>
          <div className="d-flex gap-3 mt-4">
            <button className="btn btn-primary">View leaderboard</button>
            <button className="btn btn-outline-primary">Log activity</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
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
        <Route path="/leaderboard" element={<div className="container py-5"><h2>Leaderboard</h2><p>Coming soon.</p></div>} />
        <Route path="/workouts" element={<div className="container py-5"><h2>Workouts</h2><p>Coming soon.</p></div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
