import { Component } from "react";

// If any part of a page crashes, show a calm message instead of a blank screen.
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("DeenNest page error:", error, info);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="fallback card" role="alert">
        <div className="fallback-icon" aria-hidden="true">🌙</div>
        <h2>Something went wrong on this page</h2>
        <p>Your saved progress is safe. Please try again in a moment.</p>
        <button type="button" className="btn btn-primary" onClick={() => this.setState({ error: null })}>
          Try again
        </button>
      </div>
    );
  }
}
