interface StatusBarProps {
  value: number;
  maxValue?: number;
  variant?: 'health' | 'warning' | 'danger';
  showPercentage?: boolean;
  label?: string;
}

const StatusBar = ({ 
  value, 
  maxValue = 100, 
  variant = 'health',
  showPercentage = true,
  label 
}: StatusBarProps) => {
  const percentage = Math.min((value / maxValue) * 100, 100);
  
  const getVariantStyles = () => {
    if (percentage > 60) return 'bg-success';
    if (percentage > 30) return 'bg-warning';
    return 'bg-destructive';
  };

  return (
    <div className="space-y-1.5">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center text-sm">
          {label && <span className="text-muted-foreground">{label}</span>}
          {showPercentage && (
            <span className="font-medium text-foreground">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className="status-bar">
        <div 
          className={`status-bar-fill ${getVariantStyles()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default StatusBar;
