import { 
  Wrench, 
  Car, 
  Package, 
  Settings, 
  History,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onClose?: () => void;
}

const menuItems = [
  { id: 'status', label: 'Status', icon: Car },
  { id: 'services', label: 'Serviços', icon: Wrench },
  { id: 'inventory', label: 'Inventário', icon: Package },
  { id: 'history', label: 'Histórico', icon: History },
  { id: 'settings', label: 'Configurações', icon: Settings },
];

const Sidebar = ({ activeTab, onTabChange, onClose }: SidebarProps) => {
  return (
    <div className="glass-panel h-full w-72 flex flex-col animate-slide-in">
      {/* Header */}
      <div className="p-5 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20 neon-border">
              <Wrench className="w-6 h-6 text-primary icon-glow" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-gradient">
                MECÂNICA
              </h1>
              <span className="text-xs text-muted-foreground tracking-widest">
                AUTO CENTER
              </span>
            </div>
          </div>
          {onClose && (
            <button 
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onTabChange(item.id)}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-primary icon-glow' : 'text-muted-foreground'}`} />
            <span className={`font-medium ${activeTab === item.id ? 'text-foreground' : 'text-muted-foreground'}`}>
              {item.label}
            </span>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border/50">
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-muted/30">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="font-display text-sm font-bold text-primary">JD</span>
          </div>
          <div>
            <p className="font-medium text-foreground text-sm">John Doe</p>
            <p className="text-xs text-muted-foreground">Mecânico Chefe</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
