import { useState, useEffect } from 'react';
import { CheckCircle, Loader2, Wrench } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface RepairProgressProps {
  serviceName: string;
  duration: number; // in seconds
  onComplete: () => void;
  onCancel: () => void;
}

const RepairProgress = ({ serviceName, duration, onComplete, onCancel }: RepairProgressProps) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'repairing' | 'complete'>('repairing');
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    'Analisando danos...',
    'Preparando ferramentas...',
    'Executando reparo...',
    'Finalizando serviço...',
    'Verificação final...'
  ];

  useEffect(() => {
    const totalMs = duration * 1000;
    const interval = 50;
    const increment = (100 / totalMs) * interval;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setStatus('complete');
          setTimeout(onComplete, 1000);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [duration, onComplete]);

  useEffect(() => {
    const stepInterval = (duration * 1000) / steps.length;
    const timer = setInterval(() => {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }, stepInterval);

    return () => clearInterval(timer);
  }, [duration, steps.length]);

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="glass-panel p-6 w-full max-w-md animate-scale-in">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className={`p-3 rounded-xl ${status === 'complete' ? 'bg-green-500/20' : 'bg-primary/20'} transition-colors duration-300`}>
            {status === 'complete' ? (
              <CheckCircle className="w-6 h-6 text-green-500 animate-scale-in" />
            ) : (
              <Wrench className="w-6 h-6 text-primary animate-pulse" />
            )}
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              {status === 'complete' ? 'Reparo Concluído!' : serviceName}
            </h3>
            <p className="text-sm text-muted-foreground">
              {status === 'complete' ? 'Veículo pronto para uso' : steps[currentStep]}
            </p>
          </div>
        </div>

        {/* Progress Section */}
        <div className="space-y-4">
          {/* Main Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progresso</span>
              <span className="font-mono font-semibold text-primary">{Math.round(progress)}%</span>
            </div>
            <div className="relative">
              <Progress 
                value={progress} 
                className="h-3 bg-muted/50"
              />
              {status === 'repairing' && (
                <div 
                  className="absolute top-0 h-3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer rounded-full"
                  style={{ width: '100%' }}
                />
              )}
            </div>
          </div>

          {/* Step Indicators */}
          <div className="grid grid-cols-5 gap-1 mt-4">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index <= currentStep 
                    ? 'bg-primary' 
                    : 'bg-muted/50'
                }`}
              />
            ))}
          </div>

          {/* Animation Indicator */}
          {status === 'repairing' && (
            <div className="flex items-center justify-center gap-2 py-4">
              <Loader2 className="w-5 h-5 text-primary animate-spin" />
              <span className="text-sm text-muted-foreground animate-pulse">
                Reparando veículo...
              </span>
            </div>
          )}

          {/* Sparks Animation */}
          {status === 'repairing' && progress > 20 && progress < 90 && (
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 h-1 rounded-full bg-primary animate-spark"
                  style={{ 
                    animationDelay: `${i * 0.1}s`,
                    opacity: Math.random() > 0.5 ? 1 : 0.5
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-3">
          {status === 'repairing' ? (
            <button
              onClick={onCancel}
              className="flex-1 py-2.5 px-4 rounded-lg border border-destructive/50 text-destructive hover:bg-destructive/10 transition-colors text-sm font-medium"
            >
              Cancelar
            </button>
          ) : (
            <button
              onClick={onComplete}
              className="flex-1 py-2.5 px-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium"
            >
              Fechar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RepairProgress;
