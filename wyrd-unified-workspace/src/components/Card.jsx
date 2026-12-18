
export default function Card({
  title,
  subtitle,
  icon: Icon,
  action,
  children,
  className = '',
  ...props
}) {
  return (
    <section className={`ui-card ${className}`} {...props}>
      {(title || subtitle || Icon || action) && (
        <div className="card-header">
          <div className="card-heading">
            {Icon && <Icon size={18} aria-hidden="true" />}

            <div>
              {title && <h3>{title}</h3>}
              {subtitle && <p>{subtitle}</p>}
            </div>
          </div>

          {action}
        </div>
      )}

      {children}
    </section>
  );
}
