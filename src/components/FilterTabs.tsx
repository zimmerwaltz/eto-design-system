export type FilterTabsProps<T extends string> = {
  items: readonly T[];
  activeItem: T;
  label: string;
  onChange: (item: T) => void;
  id?: string;
  className?: string;
  buttonClassName?: string;
  hidden?: boolean;
  labelForItem?: (item: T) => string;
};

export function FilterTabs<T extends string>({
  items,
  activeItem,
  label,
  onChange,
  id,
  className = "filter-tabs",
  buttonClassName = "filter-tab",
  hidden = false,
  labelForItem = (item) => item,
}: FilterTabsProps<T>) {
  return (
    <div id={id} className={className} role="group" aria-label={label} hidden={hidden}>
      {items.map((item) => {
        const isActive = item === activeItem;
        return (
          <button
            className={`${buttonClassName}${isActive ? " is-active" : ""}`}
            type="button"
            key={item}
            aria-pressed={isActive}
            onClick={() => onChange(item)}
          >
            {labelForItem(item)}
          </button>
        );
      })}
    </div>
  );
}
