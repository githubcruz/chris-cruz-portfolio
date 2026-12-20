// Metrics communicate actual results immediately. Never animate through inaccurate values.
export default function MetricCountUp({ value }) {
  return <span className="tabular-nums">{String(value)}</span>;
}
