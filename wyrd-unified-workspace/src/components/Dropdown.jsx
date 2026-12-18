
import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export default function Dropdown({
  label,
  options,
  value,
  onChange,
  menuLabel = 'Select an option',
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);
  const menuId = useId();

  const selected = options.find(
    (option) => option.value === value
  );

  const SelectedIcon = selected?.icon;

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event) {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      );
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      const index = options.findIndex(
        (option) => option.value === value
      );

      optionRefs.current[Math.max(index, 0)]?.focus();
    }
  }, [open, options, value]);

  function selectOption(option) {
    setOpen(false);
    onChange(option.value);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }

    if (event.key === 'Tab') {
      setOpen(false);
    }

    if (
      event.key === 'ArrowDown' ||
      event.key === 'ArrowUp'
    ) {
      event.preventDefault();

      if (!open) {
        setOpen(true);
        return;
      }

      const currentIndex = optionRefs.current.indexOf(
        document.activeElement
      );

      const direction =
        event.key === 'ArrowDown' ? 1 : -1;

      const nextIndex =
        (currentIndex + direction + options.length) %
        options.length;

      optionRefs.current[nextIndex]?.focus();
    }

    if (open && event.key === 'Home') {
      event.preventDefault();
      optionRefs.current[0]?.focus();
    }

    if (open && event.key === 'End') {
      event.preventDefault();
      optionRefs.current[options.length - 1]?.focus();
    }
  }

  return (
    <div
      className="custom-dropdown"
      ref={containerRef}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        className={`dropdown-trigger ${
          open ? 'dropdown-trigger--open' : ''
        }`}
        aria-label={`${label}: ${selected?.label || 'Select'}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((previous) => !previous)}
      >
        {SelectedIcon && (
          <SelectedIcon size={16} aria-hidden="true" />
        )}

        <span>{selected?.label || 'Select'}</span>

        <ChevronDown
          size={15}
          className={`dropdown-chevron ${
            open ? 'dropdown-chevron--open' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={menuId}
          className="dropdown-menu"
          role="menu"
          aria-label={menuLabel}
        >
          <div
            className="dropdown-menu-label"
            aria-hidden="true"
          >
            {menuLabel}
          </div>

          {options.map((option, index) => {
            const Icon = option.icon;
            const isSelected = option.value === value;

            return (
              <button
                key={option.value}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                tabIndex={-1}
                className={`dropdown-option ${
                  isSelected
                    ? 'dropdown-option--selected'
                    : ''
                }`}
                onClick={() => selectOption(option)}
              >
                {Icon && (
                  <Icon size={17} aria-hidden="true" />
                )}

                <span className="dropdown-option-content">
                  <strong>{option.label}</strong>

                  {option.description && (
                    <small>{option.description}</small>
                  )}
                </span>

                {isSelected && (
                  <Check size={15} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
