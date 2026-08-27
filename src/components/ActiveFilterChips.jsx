export default function ActiveFilterChips({ chips, onRemove, onClearAll }) {
  return (
    <div className="filter-chips" role="list" aria-label="Active filters">
      {chips.map((chip, i) => (
        <button
          key={`${chip.key}-${chip.value}-${i}`}
          className="chip"
          onClick={() => onRemove(chip)}
          aria-label={`Remove filter: ${chip.label}`}
          role="listitem"
        >
          {chip.label}
          <span className="chip-x" aria-hidden="true">✕</span>
        </button>
      ))}
      {chips.length > 1 && (
        <button className="clear-all-btn" onClick={onClearAll} aria-label="Clear all filters">
          Clear All
        </button>
      )}
    </div>
  );
}
