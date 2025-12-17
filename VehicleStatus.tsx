import { Car, Cog, CircleDot, Fuel } from 'lucide-react';
import StatusBar from './StatusBar';

interface VehicleStatusProps {
  engineHealth: number;
  bodyHealth: number;
  tireHealth: number;
  fuelLevel: number;
  vehicleName: string;
  vehiclePlate: string;
}

const VehicleStatus = ({
  engineHealth,
  bodyHealth,
  tireHealth,
  fuelLevel,
  vehicleName,
  vehiclePlate
}: VehicleStatusProps) => {
  return (
    <div className="glass-panel p-5 animate-fade-up">
      <div className="flex items-center gap-3 mb-5">
        <div className="p-2.5 rounded-lg bg-primary/20">
          <Car className="w-6 h-6 text-primary icon-glow" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            {vehicleName}
          </h3>
          <span className="text-sm text-muted-foreground font-medium tracking-wider">
            {vehiclePlate}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Cog className="w-4 h-4 text-primary/70" />
          <div className="flex-1">
            <StatusBar value={engineHealth} label="Motor" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Car className="w-4 h-4 text-primary/70" />
          <div className="flex-1">
            <StatusBar value={bodyHealth} label="Carroceria" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <CircleDot className="w-4 h-4 text-primary/70" />
          <div className="flex-1">
            <StatusBar value={tireHealth} label="Pneus" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Fuel className="w-4 h-4 text-secondary/70" />
          <div className="flex-1">
            <StatusBar value={fuelLevel} label="Combustível" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleStatus;
