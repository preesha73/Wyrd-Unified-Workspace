
export default function Tabs({
  items,
  active,
  onChange,
  label = 'Filter view',
}) {
  return (
    <div className="ui-tabs" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={active === item.value}
          className={`ui-tab ${
            active === item.value ? 'ui-tab--active' : ''
          }`}
          onClick={() => onChange(item.value)}
        >
          {item.label}

          {item.count !== undefined && (
            <span className="tab-count">{item.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}
