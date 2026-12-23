import React from 'react';
import { HeartHandshake, Mic, Users, BarChart3, Columns2, Sparkles } from 'lucide-react';

export default function Navbar({ activeView, setActiveView, pendingCount, urgentCount }) {
  const navItems = [
    {
      id: 'elderly',
      label: '長者語音端',
      sub: '廣東話 AI 助手',
      icon: Mic,
      activeClass: 'bg-amber-500 text-white shadow-md shadow-amber-500/25',
    },
    {
      id: 'volunteer',
      label: '青年義工端',
      sub: '鄰近智能接單',
      icon: Users,
      badge: pendingCount,
      urgent: urgentCount > 0,
      activeClass: 'bg-teal-600 text-white shadow-md shadow-teal-600/25',
    },
    {
      id: 'esg',
      label: 'NGO & 企業 ESG 後台',
      sub: '剩餘物資與數據分析',
      icon: BarChart3,
      activeClass: 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25',
    },
    {
      id: 'split',
      label: '雙屏聯動 Demo',
      sub: 'Pitching 實時展示',
      icon: Columns2,
      activeClass: 'bg-slate-900 text-white shadow-md shadow-slate-900/25',
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Brand Logo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/20">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                    智愛同行 <span className="text-teal-600">CareLink AI</span>
                  </h1>
                  <span className="hidden items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 ring-1 ring-teal-600/20 sm:inline-flex">
                    <Sparkles className="h-3 w-3" />
                    INNO MAKETHON 2.0
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  AI 智慧社區關愛平台｜廣東話語音支援 × 義工精準配對 × 企業剩餘物資 ESG 調度
                </p>
              </div>
            </div>
          </div>

          {/* Role Switcher Tabs */}
          <nav className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1.5 sm:flex sm:items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-left transition-all duration-200 ${
                    isActive
                      ? item.activeClass
                      : 'text-slate-600 hover:bg-white/80 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-bold sm:text-sm">
                      <span className="truncate">{item.label}</span>
                      {item.badge > 0 && (
                        <span
                          className={`inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold ${
                            item.urgent
                              ? 'animate-pulse bg-rose-500 text-white'
                              : isActive
                              ? 'bg-white text-teal-700'
                              : 'bg-teal-600 text-white'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div
                      className={`hidden text-[10px] xl:block ${
                        isActive ? 'text-white/85' : 'text-slate-400'
                      }`}
                    >
                      {item.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
