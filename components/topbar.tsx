export default function Topbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#151311]/80 backdrop-blur-md flex justify-between items-center w-full px-8 py-4 max-w-full mx-auto">
      <div className="flex items-center gap-8">
        <h1 className="font-headline text-2xl font-bold text-on-surface tracking-tight">Good morning, Ansh 🪗</h1>
        <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-1.5 rounded-full border border-outline-variant/10 group focus-within:border-primary/40 transition-all">
          <span className="material-symbols-outlined text-outline text-sm">search</span>
          <input
            type="text"
            placeholder="Search lessons..."
            className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder:text-outline/50 outline-none"
          />
          <span className="font-label text-[10px] bg-surface-container-high px-1.5 py-0.5 rounded ml-2 opacity-40">⌘K</span>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end">
          <span className="font-label text-primary text-lg font-bold">62</span>
          <span className="text-[10px] uppercase tracking-widest opacity-50">Avg WPM</span>
        </div>
        <div className="w-px h-8 bg-outline-variant/20"></div>
        <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">account_circle</span>
      </div>
    </header>
  )
}