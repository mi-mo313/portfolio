export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-[5px] border border-line bg-surface px-3 pt-1.5 pb-1 text-base leading-snug">
          {item}
        </li>
      ))}
    </ul>
  );
}
