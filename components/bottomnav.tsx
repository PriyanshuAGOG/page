export default function Bottomnav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-[#151311]/90 backdrop-blur-xl border-t border-[#514537]/15">
      <a href="#" className="flex flex-col items-center justify-center bg-[#2c2927] text-[#E8A44A] rounded-xl p-2 active:scale-95 transition-all">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
        <span className="font-label text-[10px]">Home</span>
      </a>
      <a href="#" className="flex flex-col items-center justify-center text-[#e8e1dd] opacity-50 p-2 active:scale-95 transition-all">
        <span className="material-symbols-outlined">school</span>
        <span className="font-label text-[10px]">Lessons</span>
      </a>
      <a href="#" className="flex flex-col items-center justify-center text-[#e8e1dd] opacity-50 p-2 active:scale-95 transition-all">
        <span className="material-symbols-outlined">music_note</span>
        <span className="font-label text-[10px]">Songs</span>
      </a>
      <a href="#" className="flex flex-col items-center justify-center text-[#e8e1dd] opacity-50 p-2 active:scale-95 transition-all">
        <span className="material-symbols-outlined">piano</span>
        <span className="font-label text-[10px]">Play</span>
      </a>
      <a href="#" className="flex flex-col items-center justify-center text-[#e8e1dd] opacity-50 p-2 active:scale-95 transition-all">
        <span className="material-symbols-outlined">group</span>
        <span className="font-label text-[10px]">Social</span>
      </a>
    </nav>
  )
}