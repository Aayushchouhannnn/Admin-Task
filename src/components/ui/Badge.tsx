interface BadgeProps {
  status: 'active' | 'inactive';
  className?: string;
}

export const Badge = ({ status, className = '' }: BadgeProps) => {
  const baseClass = status === 'active' ? 'badge-active' : 'badge-inactive';

  return (
    <span className={`${baseClass} ${className}`}>
      {status === 'active' ? 'Active' : 'Inactive'}
    </span>
  );
};
