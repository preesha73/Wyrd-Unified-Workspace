
import {
  Info,
  AlertTriangle,
  CircleAlert,
  CircleCheck,
} from 'lucide-react';

const icons = {
  info: Info,
  warning: AlertTriangle,
  danger: CircleAlert,
  success: CircleCheck,
};

export default function Alert({
  title,
  children,
  variant = 'info',
  action,
}) {
  const Icon = icons[variant] || Info;

  return (
    <div
      className={`ui-alert ui-alert--${variant}`}
      role={variant === 'danger' ? 'alert' : 'status'}
    >
      <Icon size={20} aria-hidden="true" />

      <div className="alert-content">
        {title && <strong>{title}</strong>}
        {children && <div>{children}</div>}
      </div>

      {action}
    </div>
  );
}
