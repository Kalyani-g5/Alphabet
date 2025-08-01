import * as FaIcons from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.iconContainer}>
          <FaIcons.FaExclamationTriangle size={80} style={styles.icon} />
        </div>

        <h1 style={styles.title}>404 - Page Not Found</h1>

        <p style={styles.subtitle}>Oops! The page you're looking for doesn't exist.</p>

        <p style={styles.description}>
          The URL might be incorrect, or the page may have been moved or deleted. Let's get you back to typing practice!
        </p>

        <div style={styles.buttonContainer}>
          <button
            style={styles.primaryButton}
            onClick={() => navigate('/dashboard')}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = styles.primaryButtonHover.background;
              e.currentTarget.style.transform = styles.primaryButtonHover.transform;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = styles.primaryButton.background;
              e.currentTarget.style.transform = 'none';
            }}
          >
            <FaIcons.FaHome style={{ marginRight: 8 }} />
            Go to Dashboard
          </button>

          <button
            style={styles.secondaryButton}
            onClick={() => navigate(-1)}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = styles.secondaryButtonHover.background;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = styles.secondaryButton.background;
            }}
          >
            <FaIcons.FaArrowLeft style={{ marginRight: 8 }} />
            Go Back
          </button>
        </div>

        <div style={styles.helpSection}>
          <p style={styles.helpText}>
            Need help? Visit our{' '}
            <span style={styles.link} onClick={() => navigate('/dashboard/help')}>
              Help Center
            </span>
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div style={styles.backgroundDecoration}>
        <div style={styles.circle1}></div>
        <div style={styles.circle2}></div>
        <div style={styles.circle3}></div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, rgb(0 115 191), #160078, #010030)',
    padding: '20px',
    position: 'relative' as const,
    overflow: 'hidden',
  },
  content: {
    textAlign: 'center' as const,
    color: '#fff',
    maxWidth: '600px',
    zIndex: 2,
    position: 'relative' as const,
  },
  iconContainer: {
    marginBottom: '30px',
  },
  icon: {
    color: '#ffd700',
    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 'bold',
    marginBottom: '20px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
  },
  subtitle: {
    fontSize: '1.5rem',
    marginBottom: '20px',
    opacity: 0.9,
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: 1.6,
    marginBottom: '40px',
    opacity: 0.8,
  },
  buttonContainer: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap' as const,
    marginBottom: '40px',
  },
  primaryButton: {
    background: 'linear-gradient(45deg, #ff6b6b, #ff8787)',
    color: '#fff',
    border: 'none',
    padding: '15px 30px',
    borderRadius: '50px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)',
  },
  primaryButtonHover: {
    background: 'linear-gradient(45deg, #ff5252, #ff7979)',
    transform: 'translateY(-2px)',
  },
  secondaryButton: {
    background: 'rgba(255, 255, 255, 0.2)',
    color: '#fff',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    padding: '15px 30px',
    borderRadius: '50px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
  },
  secondaryButtonHover: {
    background: 'rgba(255, 255, 255, 0.3)',
  },
  helpSection: {
    marginTop: '30px',
  },
  helpText: {
    fontSize: '1rem',
    opacity: 0.8,
  },
  link: {
    color: '#ffd700',
    textDecoration: 'underline',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  backgroundDecoration: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    zIndex: 1,
  },
  circle1: {
    position: 'absolute' as const,
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.1)',
    top: '-150px',
    right: '-150px',
  },
  circle2: {
    position: 'absolute' as const,
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.08)',
    bottom: '-100px',
    left: '-100px',
  },
  circle3: {
    position: 'absolute' as const,
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.06)',
    top: '50%',
    left: '10%',
    transform: 'translateY(-50%)',
  },
};
