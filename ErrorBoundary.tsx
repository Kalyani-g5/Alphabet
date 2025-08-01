import { Component, ErrorInfo, ReactNode } from 'react';
import { FaExclamationTriangle, FaHome, FaRedo } from 'react-icons/fa';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/dashboard';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.container}>
          <div style={styles.content}>
            <div style={styles.iconContainer}>
              <FaExclamationTriangle size={80} style={styles.icon} />
            </div>

            <h1 style={styles.title}>Oops! Something went wrong</h1>

            <p style={styles.subtitle}>We encountered an unexpected error while loading the application.</p>

            <p style={styles.description}>
              Don't worry, this happens sometimes. Try reloading the page or return to the dashboard.
            </p>

            <div style={styles.buttonContainer}>
              <button
                style={styles.primaryButton}
                onClick={this.handleReload}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = styles.primaryButtonHover.background;
                  e.currentTarget.style.transform = styles.primaryButtonHover.transform;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = styles.primaryButton.background;
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <FaRedo style={{ marginRight: 8 }} />
                Reload Page
              </button>

              <button
                style={styles.secondaryButton}
                onClick={this.handleGoHome}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = styles.secondaryButtonHover.background;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = styles.secondaryButton.background;
                }}
              >
                <FaHome style={{ marginRight: 8 }} />
                Go to Dashboard
              </button>
            </div>

            {process.env.NODE_ENV === 'development' && (
              <details style={styles.errorDetails}>
                <summary style={styles.errorSummary}>Technical Details (Development)</summary>
                <pre style={styles.errorText}>
                  {this.state.error && this.state.error.toString()}
                  {this.state.errorInfo && this.state.errorInfo.componentStack}
                </pre>
              </details>
            )}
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

    return this.props.children;
  }
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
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
    background: 'linear-gradient(45deg, #3498db, #2980b9)',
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
    boxShadow: '0 4px 15px rgba(52, 152, 219, 0.4)',
  },
  primaryButtonHover: {
    background: 'linear-gradient(45deg, #2980b9, #1c5980)',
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
  errorDetails: {
    marginTop: '30px',
    textAlign: 'left' as const,
    background: 'rgba(0, 0, 0, 0.3)',
    padding: '20px',
    borderRadius: '10px',
    maxHeight: '300px',
    overflow: 'auto',
  },
  errorSummary: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginBottom: '10px',
  },
  errorText: {
    fontSize: '0.9rem',
    whiteSpace: 'pre-wrap' as const,
    color: '#ffcccb',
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
