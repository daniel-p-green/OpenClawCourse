import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useProgressContext } from '../../context/ProgressContext';
import { COURSE_SUMMARY, NEXT_STEPS } from '../../data/completion';
import { BADGES } from '../../data/badges';

export default function CompletionPage() {
  const { progress, hasBadge } = useProgressContext();

  useEffect(() => {
    // Fire confetti on mount
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#E63946', '#F4845F', '#FFD166', '#2EC4B6', '#4EA8DE'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#E63946', '#F4845F', '#FFD166', '#2EC4B6', '#4EA8DE'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  const earnedBadges = BADGES.filter(b => hasBadge(b.id));

  return (
    <div className="completion-page">
      <div className="completion-mascot">{'\uD83E\uDD9E'}</div>
      <h1>Congratulations!</h1>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
        You have completed the entire OpenClaw Mastery Course!
      </p>
      <p style={{ fontSize: '1rem', color: 'var(--sandy-gold)', fontWeight: 700 }}>
        Total XP Earned: {progress.xp}
      </p>

      {/* Summary Table */}
      <div className="completion-summary">
        <h2 style={{ fontSize: '1.4rem', marginBottom: 'var(--space-lg)', textAlign: 'center' }}>
          What You Learned
        </h2>
        <div className="content-table-wrapper">
          <table className="content-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Key Takeaway</th>
              </tr>
            </thead>
            <tbody>
              {COURSE_SUMMARY.map((item, i) => (
                <tr key={i}>
                  <td><strong>{item.module}</strong></td>
                  <td>{item.takeaway}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Badge Showcase */}
      {earnedBadges.length > 0 && (
        <div style={{ marginTop: 'var(--space-2xl)' }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: 'var(--space-lg)' }}>
            Your Badges
          </h2>
          <div className="badge-grid">
            {earnedBadges.map(badge => (
              <div key={badge.id} className="badge-item earned">
                <div className="badge-icon">{badge.icon}</div>
                <div className="badge-name">{badge.name}</div>
                <div className="badge-desc">{badge.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next Steps */}
      <div style={{ marginTop: 'var(--space-2xl)', textAlign: 'left' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: 'var(--space-lg)', textAlign: 'center' }}>
          What's Next?
        </h2>
        <ol className="content-list" style={{ maxWidth: '600px', margin: '0 auto' }}>
          {NEXT_STEPS.map((step, i) => (
            <li key={i} style={{ marginBottom: 'var(--space-md)' }}>{step}</li>
          ))}
        </ol>
      </div>

      {/* Actions */}
      <div style={{ marginTop: 'var(--space-2xl)', display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/dashboard" className="btn btn-secondary">
          View Dashboard
        </Link>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
