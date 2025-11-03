'use client';

import { useState, useCallback } from 'react';

interface CustomSwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function CustomSwitch({
  checked: controlledChecked,
  onChange,
  disabled = false,
  className = '',
}: CustomSwitchProps) {
  // local state if component is uncontrolled
  const [internalChecked, setInternalChecked] = useState<boolean>(false);

  // use controlled value if provided
  const isChecked = controlledChecked ?? internalChecked;

  const handleToggle = useCallback(() => {
    if (disabled) return;
    const newChecked = !isChecked;
    setInternalChecked(newChecked);
    if (onChange) onChange(newChecked);
  }, [isChecked, onChange, disabled]);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isChecked}
      disabled={disabled}
      onClick={handleToggle}
      className={`inline-flex h-[1.15rem] w-8 items-center rounded-full border border-transparent shadow-sm outline-none transition-all cursor-pointer focus-visible:ring-[3px] focus-visible:ring-blue-400 focus-visible:border-blue-400 disabled:cursor-not-allowed disabled:opacity-50 ${
        isChecked ? 'bg-blue-500' : 'bg-gray-200'
      } ${className}`}
    >
      <span
        className={`block size-4 rounded-full transition-transform ${
          isChecked
            ? 'translate-x-[calc(100%-2px)] bg-white'
            : 'translate-x-0 bg-white'
        }`}
      />
    </button>
  );
}