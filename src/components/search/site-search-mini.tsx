export function SiteSearchMini() {
  return (
    <div className="flex items-center rounded-full border bg-white shadow-sm px-3 py-1.5 text-xs text-slate-600 w-48">
      <span className="mr-2 text-slate-400">⌕</span>
      <input
        className="w-full focus:outline-none"
        placeholder="Search..."
        aria-label="Search"
      />
    </div>
  );
}

