import { useState } from 'react';
import { Search, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import LoadingSkeleton from './LoadingSkeleton';

/**
 * DataTable — generic sortable/searchable/paginated data table.
 *
 * Props:
 *   columns    — array of { key, header, render, sortable }
 *   data       — array of row objects
 *   isLoading  — shows skeleton rows while true
 *   onAdd      — if provided, shows an "Add" button in the header
 *   addLabel   — label for the add button (default: "Add New")
 *   searchPlaceholder
 *   emptyMessage
 */
export default function DataTable({
  columns = [],
  data = [],
  isLoading = false,
  onAdd,
  addLabel = 'Add New',
  searchPlaceholder = 'Search…',
  emptyMessage = 'No records found.',
  title,
}) {
  const [search, setSearch]     = useState('');
  const [sortKey, setSortKey]   = useState(null);
  const [sortDir, setSortDir]   = useState('asc');
  const [page, setPage]         = useState(1);
  const PAGE_SIZE = 10;

  // Filter
  const filtered = data.filter((row) =>
    columns.some((col) => {
      const val = col.searchValue ? col.searchValue(row) : row[col.key];
      return String(val ?? '').toLowerCase().includes(search.toLowerCase());
    })
  );

  // Sort
  const sorted = sortKey
    ? [...filtered].sort((a, b) => {
        const av = a[sortKey] ?? '';
        const bv = b[sortKey] ?? '';
        const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
        return sortDir === 'asc' ? cmp : -cmp;
      })
    : filtered;

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-surface-100 dark:border-surface-800">
        <div>
          {title && (
            <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">{title}</h2>
          )}
          <p className="text-sm text-surface-500 dark:text-surface-400">
            {isLoading ? 'Loading…' : `${filtered.length} ${filtered.length === 1 ? 'record' : 'records'}`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input
              id="table-search"
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder={searchPlaceholder}
              className="input pl-9 w-48 sm:w-64"
            />
          </div>
          {/* Add button */}
          {onAdd && (
            <button id="add-btn" onClick={onAdd} className="btn-primary whitespace-nowrap">
              <Plus className="w-4 h-4" />
              {addLabel}
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="table-container rounded-none border-0">
        <table className="table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={col.sortable ? 'cursor-pointer select-none hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors' : ''}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <span className="flex items-center gap-1">
                    {col.header}
                    {col.sortable && sortKey === col.key && (
                      <span className="text-primary-500">{sortDir === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {isLoading ? (
            <LoadingSkeleton rows={5} cols={columns.length} />
          ) : paged.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={columns.length} className="text-center py-16 text-surface-400 dark:text-surface-500">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-surface-100 dark:bg-surface-800 flex items-center justify-center">
                      <Search className="w-5 h-5 text-surface-300 dark:text-surface-600" />
                    </div>
                    <p className="text-sm">{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {paged.map((row, i) => (
                <tr key={row.id ?? i}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.render ? col.render(row) : row[col.key] ?? '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </div>

      {/* Pagination */}
      {!isLoading && totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-3 border-t border-surface-100 dark:border-surface-800">
          <p className="text-xs text-surface-500 dark:text-surface-400">
            Page {page} of {totalPages} · {filtered.length} total
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-secondary btn-sm"
            >
              <ChevronLeft className="w-3 h-3" />
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="btn-secondary btn-sm"
            >
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
