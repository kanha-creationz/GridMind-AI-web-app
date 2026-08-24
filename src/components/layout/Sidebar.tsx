import React from 'react';
import {
  LayoutDashboard,
  Activity,
  Sun,
  TrendingUp,
  DollarSign,
  PieChart,
  Clock,
  Bot,
  Bell,
  Blocks,
  Cpu,
  BookOpen,
  ShieldCheck,
  Calculator,
  X,
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onSelectView: (view: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onSelectView,
  isOpenMobile,
  onCloseMobile,
}) => {
  const menuGroups = [
    {
      title: 'ANALYTICS & CORE',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
        { id: 'monitoring', label: 'Energy Monitoring', icon: <Activity className="h-4 w-4" /> },
        { id: 'solar', label: 'Solar & Renewable', icon: <Sun className="h-4 w-4" /> },
        { id: 'user-input', label: 'Energy Calculator', icon: <Calculator className="h-4 w-4" /> },
      ],
    },
    {
      title: 'RESEARCH ALGORITHMS',
      items: [
        { id: 'forecasting', label: 'Load Forecasting (ML)', icon: <TrendingUp className="h-4 w-4" /> },
        { id: 'dynamic-pricing', label: 'GA Dynamic Pricing', icon: <DollarSign className="h-4 w-4" /> },
        { id: 'clustering', label: 'K-Means Clustering', icon: <PieChart className="h-4 w-4" /> },
        { id: 'appliance-scheduler', label: 'Appliance Scheduler', icon: <Clock className="h-4 w-4" /> },
      ],
    },
    {
      title: 'INTELLIGENCE & GRID',
      items: [
        { id: 'ai-assistant', label: 'GridMind AI Assistant', icon: <Bot className="h-4 w-4" /> },
        { id: 'alerts', label: 'Alerts & Events', icon: <Bell className="h-4 w-4" /> },
        { id: 'blockchain', label: 'Blockchain Ledger', icon: <Blocks className="h-4 w-4" /> },
        { id: 'fog-architecture', label: 'Fog / Edge Nodes', icon: <Cpu className="h-4 w-4" /> },
      ],
    },
    {
      title: 'RESEARCH & SYSTEM',
      items: [
        { id: 'research-mode', label: 'Research Mode', icon: <BookOpen className="h-4 w-4" /> },
        { id: 'admin-health', label: 'Admin & System Health', icon: <ShieldCheck className="h-4 w-4" /> },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between py-5">
      <div className="space-y-6 px-3">
        {menuGroups.map((group) => (
          <div key={group.title} className="space-y-1.5">
            <h3 className="px-3 text-[10px] font-extrabold tracking-widest uppercase text-indigo-600">
              {group.title}
            </h3>
            <div className="space-y-1 mt-1">
              {group.items.map((item) => {
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectView(item.id);
                      onCloseMobile();
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-100 shadow-xs'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                    }`}
                  >
                    <span className={isActive ? 'text-indigo-600' : 'text-slate-400'}>{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* User Status Footer */}
      <div className="px-4 pt-4 border-t border-slate-200">
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-xs shadow-xs shadow-indigo-200">
              SM
            </div>
            <div className="truncate">
              <div className="text-xs font-bold text-slate-900 truncate">Dr. Souradeep M.</div>
              <div className="text-[10px] text-slate-500 font-medium truncate">Cluster 2 (Balanced Prosumer)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 bg-white min-h-[calc(100vh-4rem)]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="relative flex w-72 max-w-xs flex-1 flex-col bg-white border-r border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between px-4 h-14 border-b border-slate-200">
              <span className="font-bold text-slate-900 text-sm">Navigation Menu</span>
              <button
                onClick={onCloseMobile}
                className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{sidebarContent}</div>
          </div>
        </div>
      )}
    </>
  );
};
