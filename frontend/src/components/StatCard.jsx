/**
 * StatCard — dashboard summary metric tile.
 * Props: title, value, icon (Lucide component), color ('indigo'|'green'|'yellow'|'red'), subtitle
 */
const COLOR_MAP = {
  indigo: 'from-primary-500 to-primary-700 text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20',
  green:  'from-success-500 to-emerald-700 text-success-600 dark:text-success-500 bg-success-50 dark:bg-success-600/10',
  yellow: 'from-warning-500 to-orange-600  text-warning-600 dark:text-warning-500 bg-warning-50 dark:bg-warning-600/10',
  red:    'from-danger-500  to-rose-600    text-danger-600  dark:text-danger-500  bg-danger-50  dark:bg-danger-600/10',
};

export default function StatCard({ title, value, icon: Icon, color = 'indigo', subtitle }) {
  const colors = COLOR_MAP[color] || COLOR_MAP.indigo;
  const [bgClass, textClass, iconBgClass] = (() => {
    const parts = colors.split(' ');
    return [
      parts.slice(0, 2).join(' '),       // gradient (unused here)
      parts[2] + ' ' + parts[3],          // text color
      parts[4] + ' ' + parts[5],          // icon bg
    ];
  })();

  return (
    <div className="card p-6 hover:shadow-card-hover transition-shadow duration-200 animate-fade-in">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-surface-500 dark:text-surface-400 mb-1">{title}</p>
          <p className="text-3xl font-bold text-surface-900 dark:text-surface-50">
            {value ?? '—'}
          </p>
          {subtitle && (
            <p className="text-xs text-surface-400 dark:text-surface-500 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBgClass}`}>
          <Icon className={`w-6 h-6 ${textClass}`} />
        </div>
      </div>
    </div>
  );
}
