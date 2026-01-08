import { Building, Landmark, ShoppingCart, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

const partners = [
  { name: 'Bank BTPN', icon: <Landmark className="h-12 w-12" /> },
  { name: 'Bank Mandiri', icon: <Landmark className="h-12 w-12" /> },
  { name: 'Bukalapak SME', icon: <ShoppingCart className="h-12 w-12" /> },
  { name: 'Surabaya Integrators', icon: <Building className="h-12 w-12" /> },
  { name: 'Gojek', icon: <Activity className="h-12 w-12" /> },
  { name: 'Tokopedia', icon: <ShoppingCart className="h-12 w-12" /> },
  { name: 'Telkom Indonesia', icon: <Building className="h-12 w-12" /> },
];

const PartnerCard = ({ partner }: { partner: typeof partners[0] }) => (
    <div className="flex-shrink-0 w-48 h-24 flex flex-col items-center justify-center text-center p-4 bg-card/50 backdrop-blur-md rounded-xl shadow-lg border border-border/20 group transition-all duration-300 hover:bg-primary/10 hover:border-primary/30 hover:shadow-primary/20">
        <div className="text-primary/70 group-hover:text-primary transition-colors duration-300 mb-2">
            {partner.icon}
        </div>
        <span className="font-semibold text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
            {partner.name}
        </span>
    </div>
);

const Lane = ({ logos, speed = 'normal', direction = 'forward' }: { logos: typeof partners, speed?: 'normal' | 'slow', direction?: 'forward' | 'reverse' }) => (
  <div className={cn(
    "flex items-center space-x-8 md:space-x-16",
    direction === 'forward' ? 'animate-scroll-x' : 'animate-scroll-x-reverse'
  )}>
    {[...logos, ...logos].map((partner, index) => (
        <PartnerCard key={index} partner={partner} />
    ))}
  </div>
);


export function PartnersSection() {
  const lane1Partners = partners.slice(0, 4);
  const lane2Partners = partners.slice(4);

  return (
    <section id="partners" className="relative border-t border-border/20 overflow-hidden py-24 md:py-32 bg-background">
      <div className="absolute inset-0 z-0 bg-hyper-realistic opacity-60"/>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background z-0"/>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">Our Strategic Partner Ecosystem</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            We collaborate with industry leaders to deliver integrated and financially accessible solutions, creating a powerful, interconnected ecosystem for Indonesian enterprises.
          </p>
        </div>
      </div>
      
      {/* Desktop: Animated multi-lane highway */}
      <div className="hidden md:block">
        <div 
            className="relative w-full overflow-hidden"
            style={{
            maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
            }}
        >
            <div className="flex flex-col space-y-8 py-4">
                <Lane logos={lane1Partners} speed="normal" direction="forward" />
                <Lane logos={lane2Partners} speed="slow" direction="reverse" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        </div>
      </div>
      
      {/* Mobile: Static responsive grid */}
      <div className="md:hidden container mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {partners.map((partner) => (
                <PartnerCard key={partner.name} partner={partner} />
              ))}
          </div>
      </div>
    </section>
  );
}