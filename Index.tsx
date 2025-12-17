import MechanicPanel from '@/components/mechanic/MechanicPanel';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Main Content */}
      <MechanicPanel />

      {/* Demo Area - Simulating game background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center opacity-20">
          <p className="font-display text-6xl font-bold tracking-wider text-muted-foreground">
            FIVEM
          </p>
          <p className="text-muted-foreground mt-2 tracking-widest">
            MECHANIC SCRIPT UI
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
