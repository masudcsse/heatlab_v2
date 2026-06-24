const RADIUS_OPTIONS_KM = [0.5, 1, 1.5, 2];

function NearbyRadiusSelect({ value, onChange, className = "", disabled = false }) {
  return (
    <div className={`radius-select ${className}`.trim()}>
      <label>Nearby Search Radius</label>
      <select
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {RADIUS_OPTIONS_KM.map((radius) => (
          <option key={radius} value={radius}>
            {formatRadius(radius)} km
          </option>
        ))}
      </select>
    </div>
  );
}

function formatRadius(radius) {
  return Number.isInteger(radius) ? String(radius) : radius.toFixed(1);
}

export default NearbyRadiusSelect;
