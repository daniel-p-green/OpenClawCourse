import { Link } from 'react-router-dom';
import { useProgressContext } from '../../context/ProgressContext';
import { allModules } from '../../data/modules';

export default function LandingPage() {
  const { isModuleUnlocked, isModuleComplete, getModulePercent } = useProgressContext();

  return (
    <div className="landing-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-mascot">{'\uD83E\uDD9E'}</div>
        <h1>Dive Into OpenClaw</h1>
        <p className="hero-subtitle">The Complete OpenClaw Mastery Course</p>
        <p className="hero-tagline">
          From zero to fully configured AI assistant in 8 interactive modules.
        </p>
        <div className="hero-cta">
          <Link to="/module/1" className="btn btn-primary btn-lg">
            Start Learning
          </Link>
          <Link to="/dashboard" className="btn btn-secondary btn-lg">
            View Dashboard
          </Link>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value">8</div>
            <div className="hero-stat-label">Modules</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">40</div>
            <div className="hero-stat-label">Quiz Questions</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">~2hrs</div>
            <div className="hero-stat-label">Total Time</div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="wave-divider">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path
            d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 L1200,60 L0,60 Z"
            fill="var(--bg-primary)"
          />
        </svg>
      </div>

      {/* Course Overview */}
      <section className="course-overview">
        <h2>Course Modules</h2>
        <div className="module-grid">
          {allModules.map(mod => {
            const unlocked = isModuleUnlocked(mod.id);
            const completed = isModuleComplete(mod.id);
            const percent = getModulePercent(mod.id);

            let cardClass = 'module-card';
            if (completed) cardClass += ' completed';
            if (!unlocked) cardClass += ' locked';

            return unlocked ? (
              <Link key={mod.id} to={`/module/${mod.number}`} className={cardClass}>
                <div className="module-card-number">{mod.number}</div>
                {completed && <span className="module-card-check">{'\u2705'}</span>}
                <h3>{mod.title}</h3>
                <p>{mod.depthZone} &middot; ~{mod.estimatedMinutes} min</p>
                {percent > 0 && !completed && (
                  <div className="module-card-progress">
                    <div
                      className="module-card-progress-fill"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                )}
              </Link>
            ) : (
              <div key={mod.id} className={cardClass}>
                <div className="module-card-number">{mod.number}</div>
                <span className="module-card-lock">{'\uD83D\uDD12'}</span>
                <h3>{mod.title}</h3>
                <p>{mod.depthZone} &middot; ~{mod.estimatedMinutes} min</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Methodology */}
      <section className="methodology">
        <h2>How You Will Learn</h2>
        <div className="methodology-grid">
          <div className="methodology-item">
            <div className="methodology-item-icon">{'\uD83C\uDF0A'}</div>
            <h3>Depth-Based Progression</h3>
            <p>
              Each module takes you deeper into the ocean of knowledge, from the sunny shallows
              to the advanced abyss. Unlock modules sequentially as you prove mastery.
            </p>
          </div>
          <div className="methodology-item">
            <div className="methodology-item-icon">{'\uD83E\uDDE0'}</div>
            <h3>Active Recall Quizzes</h3>
            <p>
              Every module ends with a quiz that tests your understanding. Earn XP for correct
              answers and bonus points for getting them right on the first try.
            </p>
          </div>
          <div className="methodology-item">
            <div className="methodology-item-icon">{'\uD83C\uDFC6'}</div>
            <h3>Badges & Achievements</h3>
            <p>
              Earn badges as you progress. From your first module completion to achieving
              a perfect score on every quiz, there is always something to strive for.
            </p>
          </div>
          <div className="methodology-item">
            <div className="methodology-item-icon">{'\uD83D\uDD25'}</div>
            <h3>Daily Streaks</h3>
            <p>
              Build a learning habit with daily streaks. Come back each day to earn
              streak XP and unlock streak badges.
            </p>
          </div>
          <div className="methodology-item">
            <div className="methodology-item-icon">{'\uD83D\uDCBB'}</div>
            <h3>Hands-On Code</h3>
            <p>
              Real configuration examples with copy-to-clipboard code blocks. Everything
              you learn can be applied immediately.
            </p>
          </div>
          <div className="methodology-item">
            <div className="methodology-item-icon">{'\uD83E\uDD9E'}</div>
            <h3>Lobster-Themed Fun</h3>
            <p>
              Learning should be enjoyable. Our lobster mascot guides you through the deep,
              making even complex topics approachable.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
