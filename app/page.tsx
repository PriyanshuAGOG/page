import Sidebar from "@/components/sidebar"
import Topbar from "@/components/topbar"
import Bottomnav from "@/components/bottomnav"

export default function Home() {
  return (
    <div className="flex min-h-screen relative">
      <Sidebar />

      <main className="flex-1 md:ml-64 pb-24 md:pb-8">
        <Topbar />

        <div className="px-8 pt-6 space-y-8 max-w-7xl">
          {/* Practice Hero */}
          <section className="relative overflow-hidden rounded-3xl bg-surface-container-low min-h-[320px] flex items-center">
            <div className="absolute inset-0 z-0 opacity-20">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4"></div>
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/4"></div>
            </div>

            <div className="relative z-10 grid md:grid-cols-2 w-full p-8 md:p-12 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-label tracking-wide">ACTIVE LESSON</span>
                  <span className="flex items-center gap-1 text-orange-400 font-label text-sm">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                    7 DAY STREAK
                  </span>
                </div>

                <h2 className="font-headline text-5xl font-bold mb-4">Raag Bhairavi</h2>
                <p className="text-on-surface-variant font-body text-lg mb-8 max-w-md">Master the morning raag through precise bellows control and chromatic fingering exercises.</p>

                <button className="px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary-fixed font-bold rounded-xl flex items-center gap-3 hover:scale-[1.018] shadow-lg shadow-primary/20 transition-all">
                  Continue Lesson <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>

              <div className="flex justify-center md:justify-end">
                <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle className="text-surface-container-high" cx="50%" cy="50%" fill="transparent" r="45%" stroke="currentColor" strokeWidth="8"></circle>
                    <circle className="text-primary" cx="50%" cy="50%" fill="transparent" r="45%" stroke="currentColor" strokeDasharray="100" strokeDashoffset="25" strokeWidth="8"></circle>
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="font-label text-4xl md:text-5xl font-bold">75%</span>
                    <span className="text-[10px] md:text-xs uppercase tracking-widest opacity-50">Progress</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Grid */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-surface-container rounded-2xl p-6 flex flex-col justify-between">
              <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Best WPM</span>
              <div className="flex items-baseline gap-2 mt-4">
                <span className="text-4xl font-label text-primary">87</span>
                <span className="material-symbols-outlined text-primary text-sm">trending_up</span>
              </div>
            </div>

            <div className="bg-surface-container rounded-2xl p-6 flex flex-col justify-between">
              <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Accuracy</span>
              <div className="flex items-baseline gap-2 mt-4">
                <span className="text-4xl font-label text-secondary">94%</span>
              </div>
            </div>

            <div className="bg-surface-container rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute inset-0 bg-surface-container-high opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm z-10">
                <span className="material-symbols-outlined text-primary mb-1">lock</span>
                <span className="text-[10px] font-bold uppercase tracking-widest ml-2">Plus Only</span>
              </div>
              <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Rhythm Score</span>
              <div className="flex items-baseline gap-2 mt-4 blur-[2px]">
                <span className="text-4xl font-label text-tertiary">--</span>
              </div>
            </div>

            <div className="bg-surface-container rounded-2xl p-6 flex flex-col justify-between">
              <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Total XP</span>
              <div className="flex items-baseline gap-2 mt-4">
                <span className="text-4xl font-label">2,840</span>
              </div>
            </div>
          </section>

          {/* Main Content Areas: Lessons & Trending */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-12">
              {/* Lessons Grid */}
              <section>
                <div className="flex justify-between items-end mb-6">
                  <h3 className="font-headline text-3xl font-bold">Your Lessons</h3>
                  <a href="#" className="text-xs uppercase tracking-widest text-primary hover:underline">View Roadmap</a>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-surface-container-low rounded-2xl p-5 hover:bg-surface-container-high transition-colors cursor-pointer flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">analytics</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">Harmonics Basics II</h4>
                      <p className="text-xs text-on-surface-variant">12 of 15 exercises completed</p>
                    </div>
                  </div>
                  <div className="bg-surface-container-low rounded-2xl p-5 hover:bg-surface-container-high transition-colors cursor-pointer flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-secondary">speed</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">Tempo Management</h4>
                      <p className="text-xs text-on-surface-variant">Next: 80 BPM Challenge</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Trending Songs */}
              <section>
                <div className="flex justify-between items-end mb-6">
                  <h3 className="font-headline text-3xl font-bold">Trending Songs</h3>
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high">
                      <span className="material-symbols-outlined text-sm">chevron_left</span>
                    </button>
                    <button className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high">
                      <span className="material-symbols-outlined text-sm">chevron_right</span>
                    </button>
                  </div>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                  <div className="min-w-[200px] h-[260px] bg-gradient-to-b from-[#2c2927] to-[#1e1b19] rounded-2xl p-5 flex flex-col justify-end group cursor-pointer border border-transparent hover:border-primary/20 transition-all">
                    <div className="mb-auto">
                      <span className="text-[10px] font-label text-primary-fixed bg-primary/20 px-2 py-0.5 rounded">ADVANCED</span>
                    </div>
                    <h5 className="font-headline text-lg font-bold">Midnight in Delhi</h5>
                    <p className="text-xs opacity-60">Ustad Mansur</p>
                  </div>
                  <div className="min-w-[200px] h-[260px] bg-gradient-to-b from-[#221f1d] to-[#151311] rounded-2xl p-5 flex flex-col justify-end group cursor-pointer border border-transparent hover:border-secondary/20 transition-all">
                    <div className="mb-auto">
                      <span className="text-[10px] font-label text-secondary-fixed bg-secondary/20 px-2 py-0.5 rounded">INTERMEDIATE</span>
                    </div>
                    <h5 className="font-headline text-lg font-bold">Saffron Skies</h5>
                    <p className="text-xs opacity-60">Modern Harmonium Trio</p>
                  </div>
                  <div className="min-w-[200px] h-[260px] bg-gradient-to-b from-[#2c2927] to-[#1e1b19] rounded-2xl p-5 flex flex-col justify-end group cursor-pointer border border-transparent hover:border-tertiary/20 transition-all">
                    <div className="mb-auto">
                      <span className="text-[10px] font-label text-tertiary-fixed bg-tertiary/20 px-2 py-0.5 rounded">BEGINNER</span>
                    </div>
                    <h5 className="font-headline text-lg font-bold">The Silk Path</h5>
                    <p className="text-xs opacity-60">Traditional Folk</p>
                  </div>
                </div>
              </section>
            </div>

            {/* Activity Feed (Col 3) */}
            <aside className="space-y-6">
              <div className="bg-surface-container-low rounded-3xl p-6 h-full">
                <h3 className="font-headline text-xl font-bold mb-6">Activity Timeline</h3>

                <div className="space-y-8 relative">
                  <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-outline-variant/10"></div>

                  <div className="relative pl-10">
                    <div className="absolute left-0 w-7 h-7 bg-primary/20 border-2 border-primary rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    </div>
                    <p className="text-xs text-on-surface-variant font-label mb-1">Today, 08:45 AM</p>
                    <h4 className="text-sm font-bold">Unlocked "Raag Master" badge</h4>
                    <p className="text-xs text-on-surface-variant mt-1">+150 XP earned</p>
                  </div>

                  <div className="relative pl-10">
                    <div className="absolute left-0 w-7 h-7 bg-secondary/20 border-2 border-secondary rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-[14px] text-secondary">music_note</span>
                    </div>
                    <p className="text-xs text-on-surface-variant font-label mb-1">Yesterday</p>
                    <h4 className="text-sm font-bold">Completed "Saffron Skies"</h4>
                    <p className="text-xs text-on-surface-variant mt-1">Achieved 92% accuracy</p>
                  </div>

                  <div className="relative pl-10">
                    <div className="absolute left-0 w-7 h-7 bg-surface-container-high border-2 border-outline-variant/30 rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-[14px] text-on-surface-variant">school</span>
                    </div>
                    <p className="text-xs text-on-surface-variant font-label mb-1">2 days ago</p>
                    <h4 className="text-sm font-bold">Started Lesson 04</h4>
                    <p className="text-xs text-on-surface-variant mt-1">Basic Bellows Control</p>
                  </div>

                  <div className="relative pl-10">
                    <div className="absolute left-0 w-7 h-7 bg-primary/20 border-2 border-primary rounded-full flex items-center justify-center">
                      <span className="material-symbols-outlined text-[14px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                    </div>
                    <p className="text-xs text-on-surface-variant font-label mb-1">5 days ago</p>
                    <h4 className="text-sm font-bold">Streaked 5 Days!</h4>
                    <p className="text-xs text-on-surface-variant mt-1">Persistence pays off.</p>
                  </div>
                </div>

                <button className="w-full mt-12 py-3 bg-surface-container-high rounded-xl text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">
                  Full History
                </button>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Bottomnav />

      {/* Background Decoration */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[10%] right-[5%] w-[40vw] h-[40vw] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute bottom-[10%] left-[5%] w-[30vw] h-[30vw] rounded-full bg-secondary/5 blur-[100px]"></div>
      </div>
    </div>
  )
}