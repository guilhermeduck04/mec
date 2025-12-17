import { LucideIcon, Play, Clock, DollarSign } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  price: number;
  duration: string;
  onStartRepair?: () => void;
  isDisabled?: boolean;
}

const ServiceCard = ({ 
  icon: Icon, 
  title, 
  description, 
  price, 
  duration,
  onStartRepair,
  isDisabled = false
}: ServiceCardProps) => {
  return (
    <div className={`service-card group ${isDisabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground text-base mb-1">{title}</h4>
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5 text-primary" />
            <span className="text-base font-display font-bold text-primary">
              {price.toLocaleString()}
            </span>
          </div>
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onStartRepair?.();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/20 hover:bg-primary/30 border border-primary/30 text-primary text-sm font-medium transition-all duration-200 hover:scale-105 active:scale-95"
        >
          <Play className="w-3.5 h-3.5" />
          Iniciar
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
