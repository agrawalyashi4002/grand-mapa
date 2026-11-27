import React from 'react';
import './ErrorBoundary.css';

/**
 * Senior-Friendly React Error Boundary
 * Prevents blank white screens on unhandled runtime errors,
 * hides technical stack traces, and provides a clear Return Home recovery action.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log detailed diagnostics in dev console only (never in UI)
    console.error('[Grand MAPA ErrorBoundary caught an error]:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-container fade-in">
          <div className="error-boundary-card shadow-medium">
            <div className="error-icon-circle">
              <span role="img" aria-label="Sunflower">🌻</span>
            </div>

            <h1 className="error-boundary-title">
              We Encountered a Small Hiccup
            </h1>

            <p className="error-boundary-message">
              Don't worry! Your learning progress is safe.
              <br />
              Please tap the button below to return to the home screen and continue learning.
            </p>

            <div className="error-boundary-actions">
              <button
                type="button"
                className="btn-error-home"
                onClick={this.handleReset}
              >
                🏠 Return to Home Screen
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
