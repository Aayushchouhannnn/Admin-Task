import { ReactNode, useEffect } from 'react';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
  icon?: ReactNode;
}

export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary',
  icon,
}: ConfirmModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-secondary-900/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="relative bg-white dark:bg-secondary-800 rounded-xl shadow-xl max-w-md w-full p-6 transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {icon && (
            <div
              className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full mb-4 ${
                variant === 'danger'
                  ? 'bg-danger-100 dark:bg-danger-900/20'
                  : 'bg-primary-100 dark:bg-primary-900/20'
              }`}
            >
              <div
                className={
                  variant === 'danger'
                    ? 'text-danger-600 dark:text-danger-400'
                    : 'text-primary-600 dark:text-primary-400'
                }
              >
                {icon}
              </div>
            </div>
          )}

          <h3 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 text-center mb-2">
            {title}
          </h3>

          <p className="text-sm text-secondary-600 dark:text-secondary-400 text-center mb-6">
            {message}
          </p>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-secondary-200 dark:bg-secondary-700 text-secondary-900 dark:text-secondary-100 rounded-lg font-medium hover:bg-secondary-300 dark:hover:bg-secondary-600 focus:outline-none focus:ring-2 focus:ring-secondary-500 transition-colors"
            >
              {cancelText}
            </button>
            <button
              onClick={handleConfirm}
              className={`flex-1 px-4 py-2 rounded-lg font-medium focus:outline-none focus:ring-2 transition-colors ${
                variant === 'danger'
                  ? 'bg-danger-500 hover:bg-danger-600 text-white focus:ring-danger-500'
                  : 'bg-primary-600 hover:bg-primary-700 text-white focus:ring-primary-500'
              }`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
