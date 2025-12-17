import { Package } from 'lucide-react';

interface PartItemProps {
  name: string;
  quantity: number;
  quality: 'comum' | 'raro' | 'premium';
}

const PartItem = ({ name, quantity, quality }: PartItemProps) => {
  const qualityColors = {
    comum: 'text-muted-foreground bg-muted/50',
    raro: 'text-primary bg-primary/20',
    premium: 'text-secondary bg-secondary/20'
  };

  const qualityLabels = {
    comum: 'Comum',
    raro: 'Raro',
    premium: 'Premium'
  };

  return (
    <div className="part-item">
      <div className="flex items-center gap-3">
        <Package className="w-4 h-4 text-muted-foreground" />
        <span className="text-foreground font-medium">{name}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${qualityColors[quality]}`}>
          {qualityLabels[quality]}
        </span>
        <span className="text-muted-foreground font-mono text-sm">x{quantity}</span>
      </div>
    </div>
  );
};

export default PartItem;
