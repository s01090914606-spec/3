import React from 'react';

const ProfileView: React.FC = () => {
  const handleMenuClick = (title: string) => {
    alert(`进入 ${title} (Coming Soon)`);
  };

  return (
    <div className="flex flex-col h-full bg-background-light relative overflow-x-hidden">
        {/* Texture */}
        <div className="fixed inset-0 pointer-events-none bg-rice-paper mix-blend-multiply opacity-50 z-0"></div>

        <div className="relative z-10 flex flex-col h-full overflow-y-auto hide-scrollbar pb-24">
            {/* Header */}
            <header className="flex flex-col items-center pt-12 pb-6 px-6 relative">
                 {/* Decorative Circle */}
                 <div className="absolute top-10 w-40 h-40 rounded-full border border-primary-light/20 animate-[spin_10s_linear_infinite] opacity-60" style={{borderStyle: 'double', borderWidth: '4px'}}></div>
                 
                 <div className="relative w-32 h-32 mb-5">
                     <div className="w-full h-full rounded-full p-1 bg-gradient-to-tr from-primary-light/10 to-primary-light/40">
                         <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlMXFeY-Uw-mIkwu1vzxGt9KSoNKcvzw1sBVpXyl9zbRbrKLKLJ2sWxd8o168RFWcyMnKP197sySct2Dq-x0nR3524mTHOYQKm3QLvGTFzlpTUmUA00lFOn27Ifgzc-s3CosgK-bRyBrNgArtLVfHUqyrHewXeEApkECWrUpR9Fj0YLYfRCS6-1xpJEE2yIBMk7rwYvqKNzauaegaTeyCGomfJ4zUQuG7Ky-ujEKWjbEb3MW1vZuLPrAeHQEssQhrWvYDCroaxJaU" 
                            alt="Avatar" 
                            className="w-full h-full object-cover rounded-full border-2 border-background-light"
                         />
                     </div>
                     <div className="absolute bottom-1 right-1 bg-background-light rounded-full p-1 shadow-sm border border-primary-light/20">
                         <span className="material-symbols-outlined text-primary-light text-sm p-0.5">verified_user</span>
                     </div>
                 </div>

                 <div className="text-center space-y-2">
                     <h1 className="text-2xl font-bold tracking-wide text-ink font-serif">食刻体验官</h1>
                     <div className="flex items-center justify-center gap-2">
                         <span className="w-8 h-[1px] bg-primary-light/40"></span>
                         <p className="text-stone-500 text-sm font-medium italic font-serif">粗茶淡饭，以此修身</p>
                         <span className="w-8 h-[1px] bg-primary-light/40"></span>
                     </div>
                 </div>
            </header>

            {/* Fan Chart Section */}
            <section className="px-5 py-4">
                <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-primary-light/5 relative overflow-hidden">
                    {/* Watermark */}
                    <div className="absolute -right-10 -bottom-10 opacity-[0.03] pointer-events-none transform rotate-12">
                        <span className="material-symbols-outlined text-[180px]">water_drop</span>
                    </div>

                    <div className="flex justify-between items-end mb-6">
                        <div>
                            <h2 className="text-lg font-bold text-ink mb-1 font-serif">本周成就</h2>
                            <p className="text-xs text-stone-400">热量趋势 & 减脂进度</p>
                        </div>
                        <div className="text-right">
                            <span className="text-3xl font-sans font-bold text-primary-light">-2.5<span className="text-sm font-sans ml-1 text-stone-400">kg</span></span>
                        </div>
                    </div>

                    {/* Chart SVG */}
                    <div className="relative h-40 w-full flex justify-center items-end pb-2 overflow-hidden">
                        <svg className="w-full h-full absolute bottom-0" viewBox="0 0 300 160">
                            <defs>
                                <linearGradient id="fanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" style={{stopColor: '#11d493', stopOpacity: 0.2}} />
                                    <stop offset="100%" style={{stopColor: '#11d493', stopOpacity: 0}} />
                                </linearGradient>
                            </defs>
                            {/* Spokes */}
                            <path d="M150 150 L30 150" stroke="#e5e7eb" strokeDasharray="2 2" strokeWidth="1"></path>
                            <path d="M150 150 L270 150" stroke="#e5e7eb" strokeDasharray="2 2" strokeWidth="1"></path>
                            <path d="M150 150 L60 80" opacity="0.5" stroke="#e5e7eb" strokeWidth="1"></path>
                            <path d="M150 150 L100 50" opacity="0.5" stroke="#e5e7eb" strokeWidth="1"></path>
                            <path d="M150 150 L150 30" opacity="0.5" stroke="#e5e7eb" strokeWidth="1"></path>
                            <path d="M150 150 L200 50" opacity="0.5" stroke="#e5e7eb" strokeWidth="1"></path>
                            <path d="M150 150 L240 80" opacity="0.5" stroke="#e5e7eb" strokeWidth="1"></path>

                            {/* Arcs */}
                            <path d="M30 150 A 120 120 0 0 1 270 150" fill="none" stroke="#e5e7eb" strokeWidth="1" className="transform-origin-bottom animate-[fanOpen_1.5s_ease-out_forwards]"></path>
                            <path d="M150 150 L50 90 A 110 110 0 0 1 250 90 Z" fill="url(#fanGradient)" opacity="0.8" className="transform-origin-bottom animate-[fanOpen_1.5s_ease-out_forwards]"></path>
                            
                            {/* Main Line */}
                            <path d="M50 90 Q 150 20 250 90" fill="none" stroke="#11d493" strokeLinecap="round" strokeWidth="3" className="transform-origin-bottom animate-[fanOpen_1.5s_ease-out_forwards]"></path>
                            
                            {/* Dots */}
                            <circle className="animate-pulse" cx="50" cy="90" fill="#11d493" r="3"></circle>
                            <circle cx="100" cy="65" fill="#11d493" r="3"></circle>
                            <circle cx="150" cy="55" fill="#11d493" r="3"></circle>
                            <circle cx="200" cy="65" fill="#11d493" r="3"></circle>
                            <circle cx="250" cy="90" fill="#11d493" r="3"></circle>
                        </svg>
                        <div className="absolute bottom-2 w-full flex justify-between px-8 text-[10px] text-stone-400 font-medium">
                            <span>Mon</span>
                            <span>Wed</span>
                            <span>Fri</span>
                            <span>Sun</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Menu Links */}
            <nav className="flex-1 px-5 py-2 space-y-4">
                {[
                    { icon: 'bookmark_border', title: '我的收藏', sub: '心仪食谱与食材', color: 'text-primary-light' },
                    { icon: 'soup_kitchen', title: '烹饪历史', sub: '昨日滋味，今日回甘', color: 'text-primary-light' },
                    { icon: 'spa', title: '营养设置', sub: '定制专属膳食计划', color: 'text-primary-light' },
                    { icon: 'brush', title: '主题：水墨', sub: '淡雅如画，静谧如诗', color: 'text-primary-light', extra: true },
                ].map((item, i) => (
                    <button 
                        key={i} 
                        onClick={() => handleMenuClick(item.title)}
                        className="w-full group flex items-center p-4 bg-white rounded-2xl border border-transparent hover:border-primary-light/20 transition-all duration-300 shadow-sm hover:shadow-md text-left"
                    >
                        <div className="w-12 h-12 rounded-full bg-[#e7f3ed] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <span className={`material-symbols-outlined ${item.color}`}>{item.icon}</span>
                        </div>
                        <div className="ml-4 flex-1">
                            <h3 className="text-base font-bold text-ink">{item.title}</h3>
                            <p className="text-xs text-stone-400 mt-0.5">{item.sub}</p>
                        </div>
                        {item.extra && <div className="w-3 h-3 rounded-full bg-primary-light mr-2 shadow-[0_0_8px_rgba(15,189,102,0.6)]"></div>}
                        <span className="material-symbols-outlined text-stone-300 group-hover:text-primary-light transition-colors">chevron_right</span>
                    </button>
                ))}
            </nav>
        </div>
    </div>
  );
};

export default ProfileView;
