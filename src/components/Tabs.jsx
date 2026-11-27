import { useRef } from 'react';

export function Tabs({ tabs, activeTab, onChange, ariaLabel = 'Content sections' }) {
  const buttonRefs = useRef([]);

  function handleKeyDown(event, index) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + direction + tabs.length) % tabs.length;
    onChange(tabs[nextIndex].id);
    buttonRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex items-center gap-6 border-b border-white/10"
    >
      {tabs.map((tab, index) => {
        const selected = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`relative min-h-[44px] pb-3.5 pt-2 text-sm font-bold tracking-tight transition-colors duration-200 whitespace-nowrap sm:text-base ${
              selected ? 'text-white' : 'text-[#8f8f8f] hover:text-[#d4d4d4]'
            }`}
          >
            <span>{tab.label}</span>
            {selected ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-white"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
