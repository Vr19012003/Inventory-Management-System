/**
 * LoadingSkeleton — animated shimmer rows for table loading states.
 */
export default function LoadingSkeleton({ rows = 5, cols = 4 }) {
  return (
    <tbody>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r} className="border-b border-surface-100 dark:border-surface-800">
          {Array.from({ length: cols }).map((_, c) => (
            <td key={c} className="px-4 py-3.5">
              <div
                className="skeleton h-4 rounded-lg"
                style={{ width: `${60 + Math.random() * 30}%` }}
              />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

/**
 * SkeletonBlock — a simple rectangular shimmer placeholder.
 */
export function SkeletonBlock({ className = 'h-4 w-full' }) {
  return <div className={`skeleton rounded-lg ${className}`} />;
}
