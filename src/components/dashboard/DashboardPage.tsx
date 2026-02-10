import { Link } from 'react-router-dom';
import { useProgressContext } from '../../context/ProgressContext';
import { allModules } from '../../data/modules';
import { getDepthLevel, getNextDepthLevel } from '../../data/depth-levels';
import { BADGES } from '../../data/badges';

export default function DashboardPage() {
  const {
    progress,
    isModuleUnlocked,
    isModuleComplete,
    getModulePercent,
    getOverallPercent,
    hasBadge,
  } = useProgressContext();

  const depthLevel = getDepthLevel(progress.xp);
  const nextLevel = getNextDepthLevel(progress.xp);
  const overallPercent = getOverallPercent();
  const completedModules = allModules.filter(m => isModuleComplete(m.id)).length;

  return (
    <div className="dashboard">
      <h1>Your Progress</h1>

      {/* Stats */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-card-icon">{'\u2B50'}</div>
          <div className="stat-card-value" style={{ color: 'var(--sandy-gold)' }}>
            {progress.xp}
          </div>
          <div className="stat-card-label">Total XP</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">{'\uD83C\uDF0A'}</div>
          <div className="stat-card-value" style={{ color: 'var(--surf-blue)' }}>
            Lv.{depthLevel.level}
          </div>
          <div className="stat-card-label">{depthLevel.title}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">{'\uD83D\uDD25'}</div>
          <div className="stat-card-value" style={{ color: 'var(--coral-orange)' }}>
            {progress.streak.current}
          </div>
          <div className="stat-card-label">Day Streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">{'\uD83D\uDCCA'}</div>
          <div className="stat-card-value" style={{ color: 'var(--sea-foam)' }}>
            {overallPercent}%
          </div>
          <div className="stat-card-label">Complete</div>
        </div>
      </div>

      {/* Next Level */}
      {nextLevel && (
        <div
          style={{
            marginBottom: 'var(--space-2xl)',
            padding: 'var(--space-lg)',
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(78, 168, 222, 0.1)',
          }}
        >
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            Next level: <strong style={{ color: 'var(--surf-blue)' }}>{nextLevel.title}</strong>{' '}
            ({nextLevel.xpRequired - progress.xp} XP to go)
          </p>
          <div className="module-progress-bar">
            <div
              className="module-progress-bar-fill"
              style={{
                width: `${Math.min(
                  100,
                  ((progress.xp - depthLevel.xpRequired) /
                    (nextLevel.xpRequired - depthLevel.xpRequired)) *
                    100
                )}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Module List */}
      <h2 style={{ fontSize: '1.4rem', marginBottom: 'var(--space-lg)' }}>Modules</h2>
      <div className="module-grid" style={{ marginBottom: 'var(--space-2xl)' }}>
        {allModules.map(mod => {
          const unlocked = isModuleUnlocked(mod.id);
          const completed = isModuleComplete(mod.id);
          const percent = getModulePercent(mod.id);

          let cardClass = 'module-card';
          if (completed) cardClass += ' completed';
          if (!unlocked) cardClass += ' locked';

          const modProgress = progress.modules[mod.id];
          const sectionsRead = modProgress?.sectionsRead.length ?? 0;
          const totalSections = mod.sections.length;

          return unlocked ? (
            <Link key={mod.id} to={`/module/${mod.number}`} className={cardClass}>
              <div className="module-card-number">{mod.number}</div>
              {completed && <span className="module-card-check">{'\u2705'}</span>}
              <h3>{mod.title}</h3>
              <p>
                {sectionsRead}/{totalSections} sections
                {modProgress?.quiz.completed ? ' \u2022 Quiz passed' : ''}
              </p>
              <div className="module-card-progress">
                <div
                  className="module-card-progress-fill"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </Link>
          ) : (
            <div key={mod.id} className={cardClass}>
              <div className="module-card-number">{mod.number}</div>
              <span className="module-card-lock">{'\uD83D\uDD12'}</span>
              <h3>{mod.title}</h3>
              <p>Complete Module {mod.number - 1} to unlock</p>
            </div>
          );
        })}
      </div>

      {/* Completion link */}
      {completedModules === allModules.length && (
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
          <Link to="/completion" className="btn btn-success btn-lg">
            View Course Completion {'\uD83C\uDF89'}
          </Link>
        </div>
      )}

      {/* Badges */}
      <h2 style={{ fontSize: '1.4rem', marginBottom: 'var(--space-lg)' }}>Badges</h2>
      <div className="badge-grid">
        {BADGES.map(badge => {
          const earned = hasBadge(badge.id);
          return (
            <div key={badge.id} className={`badge-item ${earned ? 'earned' : 'locked'}`}>
              <div className="badge-icon">{badge.icon}</div>
              <div className="badge-name">{badge.name}</div>
              <div className="badge-desc">{badge.description}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
