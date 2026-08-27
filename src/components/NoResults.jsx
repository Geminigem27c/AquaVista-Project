export default function NoResults({ onReset }) {
  return (
    <div className="no-results" role="status" aria-live="polite">
      <div className="no-results-icon">🌊</div>
      <h3>No items match your criteria</h3>
      <p>The ocean is vast — try adjusting your filters to find what you're looking for.</p>
      <button className="no-results-reset" onClick={onReset} aria-label="Reset all filters">
        Reset Filters
      </button>
    </div>
  );
}
