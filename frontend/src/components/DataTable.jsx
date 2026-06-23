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
    <div className="bg-surface rounded-xl shadow-sm border border-outline-variant overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-outline-variant">
        <div>
          {title && (
            <h2 className="font-headline-md text-headline-md text-on-surface">{title}</h2>
          )}
          <p className="text-body-md text-on-surface-variant">
            {isLoading ? 'Loading…' : `${filtered.length} ${filtered.length === 1 ? 'record' : 'records'}`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="flex items-center bg-surface-container-low border border-outline-variant rounded-full px-4 py-1.5 w-48 sm:w-64 focus-within:ring-2 focus-within:ring-primary transition-all">
            <span className="material-symbols-outlined text-on-surface-variant mr-2 text-[20px]">search</span>
            <input
              id="table-search"
              type="text"
              value={search}
              onChange={handleSearch}
              placeholder={searchPlaceholder}
              className="bg-transparent border-none focus:ring-0 text-body-md w-full placeholder:text-on-surface-variant p-0"
            />
          </div>
          {/* Add button */}
          {onAdd && (
            <button id="add-btn" onClick={onAdd} className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-lg font-label-md shadow-sm hover:bg-primary-container active:scale-95 transition-all">
              <span className="material-symbols-outlined text-[18px]">add</span>
              {addLabel}
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-6 py-4 font-label-md text-on-surface-variant uppercase tracking-wider ${col.sortable ? 'cursor-pointer select-none hover:bg-surface-container transition-colors' : ''}`}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <span className="flex items-center gap-1">
                    {col.header}
                    {col.sortable && sortKey === col.key && (
                      <span className="material-symbols-outlined text-primary text-[16px]">{sortDir === 'asc' ? 'arrow_upward' : 'arrow_downward'}</span>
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
            <tbody className="divide-y divide-outline-variant/30">
              {paged.map((row, i) => (
                <tr key={row.id ?? i} className="hover:bg-surface-container-lowest transition-colors group">
                  {columns.map((col) => (
                    <td key={col.key} className="px-6 py-4 font-body-md text-on-surface">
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
        <div className="px-6 py-4 border-t border-outline-variant flex items-center justify-between">
          <span className="text-body-sm text-on-surface-variant">
            Page {page} of {totalPages} · {filtered.length} total
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg border border-outline-variant hover:bg-surface-container transition-all disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg border border-outline-variant hover:bg-surface-container transition-all disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
