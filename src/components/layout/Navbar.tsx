import { Link } from 'react-router-dom';
import { useProgressContext } from '../../context/ProgressContext';

export default function Navbar() {
  const { progress, getOverallPercent } = useProgressContext();
  const overallPercent = getOverallPercent();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="lobster-icon">{'\uD83E\uDD9E'}</span>
        <span>OpenClaw Mastery</span>
      </Link>

      <div className="navbar-nav">
        <div className="navbar-xp">
          {'\u2B50'} {progress.xp} XP
        </div>
        {progress.streak.current > 0 && (
          <div className="navbar-streak">
            {'\uD83D\uDD25'} {progress.streak.current} day{progress.streak.current !== 1 ? 's' : ''}
          </div>
        )}
        <div className="navbar-progress-mini">
          <div
            className="navbar-progress-mini-fill"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
        <Link to="/dashboard" className="btn btn-sm btn-secondary">
          Dashboard
        </Link>
      </div>
    </nav>
  );
}
