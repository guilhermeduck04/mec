import { useState } from 'react';
import { Wrench, Cog, CircleDot, Paintbrush, Zap, Gauge } from 'lucide-react';
import Sidebar from './Sidebar';
import VehicleStatus from './VehicleStatus';
import ServiceCard from './ServiceCard';
import PartItem from './PartItem';
import RepairProgress from './RepairProgress';

interface RepairState {
  isRepairing: boolean;
  serviceName: string;
  duration: number;
}

const services = [
  {
    icon: Wrench,
    title: 'Reparo Completo',
    description: 'Restauração total do veículo incluindo motor, carroceria e sistemas',
    price: 5000,
    duration: '15 min',
    durationSeconds: 8
  },
  {
    icon: Cog,
    title: 'Revisão do Motor',
    description: 'Diagnóstico e reparo de componentes do motor',
    price: 2500,
    duration: '8 min',
    durationSeconds: 5
  },
  {
    icon: CircleDot,
    title: 'Troca de Pneus',
    description: 'Substituição de pneus danificados por novos',
    price: 800,
    duration: '3 min',
    durationSeconds: 3
  },
  {
    icon: Paintbrush,
    title: 'Reparo de Lataria',
    description: 'Conserto de amassados e danos na carroceria',
    price: 1500,
    duration: '5 min',
    durationSeconds: 4
  },
  {
    icon: Zap,
    title: 'Sistema Elétrico',
    description: 'Diagnóstico e reparo de problemas elétricos',
    price: 1200,
    duration: '6 min',
    durationSeconds: 4
  },
  {
    icon: Gauge,
    title: 'Tune-Up',
    description: 'Otimização de performance do veículo',
    price: 3500,
    duration: '10 min',
    durationSeconds: 6
  }
];

const parts = [
  { name: 'Kit de Ferramentas', quantity: 5, quality: 'comum' as const },
  { name: 'Peça de Motor', quantity: 3, quality: 'raro' as const },
  { name: 'Filtro de Óleo', quantity: 12, quality: 'comum' as const },
  { name: 'Turbo Compressor', quantity: 1, quality: 'premium' as const },
  { name: 'Suspensão Sport', quantity: 2, quality: 'raro' as const },
  { name: 'Pneu Off-Road', quantity: 8, quality: 'comum' as const },
];

const MechanicPanel = () => {
  const [activeTab, setActiveTab] = useState('status');
  const [isOpen, setIsOpen] = useState(true);
  const [repairState, setRepairState] = useState<RepairState>({
    isRepairing: false,
    serviceName: '',
    duration: 0
  });

  const handleStartRepair = (serviceName: string, durationSeconds: number) => {
    setRepairState({
      isRepairing: true,
      serviceName,
      duration: durationSeconds
    });
  };

  const handleRepairComplete = () => {
    setRepairState({
      isRepairing: false,
      serviceName: '',
      duration: 0
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'status':
        return (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">
              Status do Veículo
            </h2>
            <VehicleStatus
              vehicleName="Karin Sultan RS"
              vehiclePlate="ABC-1234"
              engineHealth={75}
              bodyHealth={45}
              tireHealth={90}
              fuelLevel={60}
            />
          </div>
        );
      
      case 'services':
        return (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">
              Serviços Disponíveis
            </h2>
            <div className="grid gap-3">
              {services.map((service, index) => (
                <div key={index} className="animate-fade-up" style={{ animationDelay: `${index * 0.05}s` }}>
                  <ServiceCard 
                    icon={service.icon}
                    title={service.title}
                    description={service.description}
                    price={service.price}
                    duration={service.duration}
                    onStartRepair={() => handleStartRepair(service.title, service.durationSeconds)}
                    isDisabled={repairState.isRepairing}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'inventory':
        return (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">
              Inventário de Peças
            </h2>
            <div className="glass-panel p-4 space-y-2">
              {parts.map((part, index) => (
                <div key={index} className="animate-fade-up" style={{ animationDelay: `${index * 0.05}s` }}>
                  <PartItem {...part} />
                </div>
              ))}
            </div>
          </div>
        );

      case 'history':
        return (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">
              Histórico de Serviços
            </h2>
            <div className="glass-panel p-6 text-center">
              <p className="text-muted-foreground">Nenhum serviço realizado ainda.</p>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">
              Configurações
            </h2>
            <div className="glass-panel p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Notificações</span>
                  <div className="w-12 h-6 bg-primary/30 rounded-full relative cursor-pointer">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-primary rounded-full transition-transform" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Sons</span>
                  <div className="w-12 h-6 bg-muted rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-muted-foreground rounded-full transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed left-4 top-1/2 -translate-y-1/2 p-3 glass-panel hover:bg-primary/20 transition-colors"
      >
        <Wrench className="w-6 h-6 text-primary" />
      </button>
    );
  }

  return (
    <>
      {repairState.isRepairing && (
        <RepairProgress
          serviceName={repairState.serviceName}
          duration={repairState.duration}
          onComplete={handleRepairComplete}
          onCancel={handleRepairComplete}
        />
      )}
      
      <div className="fixed inset-y-0 left-0 flex gap-4 p-4 z-50">
        <Sidebar 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          onClose={() => setIsOpen(false)}
        />
        
        <div className="w-80 overflow-y-auto scrollbar-thin">
          {renderContent()}
        </div>
      </div>
    </>
  );
};

export default MechanicPanel;
