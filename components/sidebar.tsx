export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 bg-[#1e1b19] shadow-[20px_0_40px_rgba(13,11,9,0.4)] z-50 py-6">
      <div className="px-8 mb-10">
        <span className="font-headline text-xl text-[#E8A44A]">TypeHarmonium</span>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        <a href="#" className="border-l-4 border-[#E8A44A] bg-[#221f1d] text-[#E8A44A] font-bold px-4 py-3 flex items-center gap-4 transition-transform duration-200 scale-[1.02]">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="font-body text-sm uppercase tracking-widest">Home</span>
        </a>
        <a href="#" className="text-[#e8e1dd] opacity-60 px-4 py-3 flex items-center gap-4 hover:bg-[#2c2927] hover:text-[#E8A44A] transition-colors">
          <span className="material-symbols-outlined">school</span>
          <span className="font-body text-sm uppercase tracking-widest">Lessons</span>
        </a>
        <a href="#" className="text-[#e8e1dd] opacity-60 px-4 py-3 flex items-center gap-4 hover:bg-[#2c2927] hover:text-[#E8A44A] transition-colors">
          <span className="material-symbols-outlined">music_note</span>
          <span className="font-body text-sm uppercase tracking-widest">Songs</span>
        </a>
        <a href="#" className="text-[#e8e1dd] opacity-60 px-4 py-3 flex items-center gap-4 hover:bg-[#2c2927] hover:text-[#E8A44A] transition-colors">
          <span className="material-symbols-outlined">piano</span>
          <span className="font-body text-sm uppercase tracking-widest">Free Play</span>
        </a>
        <a href="#" className="text-[#e8e1dd] opacity-60 px-4 py-3 flex items-center gap-4 hover:bg-[#2c2927] hover:text-[#E8A44A] transition-colors">
          <span className="material-symbols-outlined">emoji_events</span>
          <span className="font-body text-sm uppercase tracking-widest">Challenges</span>
        </a>
        <a href="#" className="text-[#e8e1dd] opacity-60 px-4 py-3 flex items-center gap-4 hover:bg-[#2c2927] hover:text-[#E8A44A] transition-colors">
          <span className="material-symbols-outlined">group</span>
          <span className="font-body text-sm uppercase tracking-widest">Duet Mode</span>
        </a>
        <a href="#" className="text-[#e8e1dd] opacity-60 px-4 py-3 flex items-center gap-4 hover:bg-[#2c2927] hover:text-[#E8A44A] transition-colors">
          <span className="material-symbols-outlined">leaderboard</span>
          <span className="font-body text-sm uppercase tracking-widest">Leaderboard</span>
        </a>
      </nav>

      <div className="mt-auto px-4 flex flex-col gap-4">
        <div className="bg-[#2c2927] p-4 rounded-xl">
          <div className="flex items-center gap-3 mb-2">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6LWmnTRKP2PuzMcoRfysnbBn8xHWqCMD6Rx6t2aSznEdRcE53WVn7g19TYggAQXQMUhzhPL0aDYErKi8EQHEnjaJsjAukMLZ0x9MboeuOfYo_WPYNdM5TBVZOug5FtMaWCnaq8vJSeWHNJnEr0zncnOQoLSe7X45PpGBJzAlhA31ZHxTITOSHlUN-YYnn19u-x92-n80qtI3p_NOsAjUUP4esQaMof-kaDprq0mf6p8-Ff4AZ-clwrJHqVLQO14TLFjK9ZeQlv8CY"
              alt="User Avatar"
              className="w-10 h-10 rounded-full border border-outline-variant/30"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-tighter">Master Pianist</p>
              <p className="font-label text-[10px] text-primary">1,240 XP</p>
            </div>
          </div>
          <button className="w-full py-2 bg-gradient-to-r from-primary to-primary-container text-on-primary-fixed text-xs font-bold rounded-lg hover:scale-[1.018] shadow-lg transition-all">
            Upgrade to Premium
          </button>
        </div>

        <div className="flex flex-col gap-1 border-t border-outline-variant/10 pt-4">
          <a href="#" className="text-[#e8e1dd] opacity-60 px-4 py-2 flex items-center gap-3 hover:text-primary text-xs tracking-widest uppercase">
            <span className="material-symbols-outlined text-sm">settings</span> Settings
          </a>
          <a href="#" className="text-[#e8e1dd] opacity-60 px-4 py-2 flex items-center gap-3 hover:text-primary text-xs tracking-widest uppercase">
            <span className="material-symbols-outlined text-sm">workspace_premium</span> Upgrade
          </a>
        </div>
      </div>
    </aside>
  )
}