import { AlertTriangle } from 'lucide-react';

/**
 * ConfirmDialog — modal confirmation for destructive actions.
 *
 * Props:
 *   isOpen, onClose, onConfirm, isLoading
 *   title, description
 *   confirmLabel (default: "Delete"), confirmColor (default: 'danger')
 */
export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  title = 'Are you sure?',
  description = 'This action cannot be undone.',
  confirmLabel = 'Delete',
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-panel max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-danger-50 dark:bg-danger-600/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-danger-500" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-surface-900 dark:text-surface-100">{title}</h3>
              <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">{description}</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-surface-100 dark:border-surface-800 bg-surface-50 dark:bg-surface-900/50 rounded-b-2xl">
          <button id="confirm-cancel-btn" onClick={onClose} className="btn-secondary" disabled={isLoading}>
            Cancel
          </button>
          <button id="confirm-action-btn" onClick={onConfirm} className="btn-danger" disabled={isLoading}>
            {isLoading ? 'Deleting…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
