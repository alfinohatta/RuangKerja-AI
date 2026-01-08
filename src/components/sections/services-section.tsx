import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BrainCircuit, Building, TrendingUp, Users, Smile, Bot } from 'lucide-react';

const services = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary drop-shadow-lg" />,
    title: 'Cognitive Spatial Fabric',
    description: 'The core of our platform. A hybrid edge-cloud architecture that treats your physical workspace as a living system that learns, adapts, and self-optimizes for peak performance.',
  },
  {
    icon: <Building className="h-10 w-10 text-primary drop-shadow-lg" />,
    title: 'Dynamic Space Allocation',
    description: 'Intelligently reconfigures desks, meeting rooms, and collaboration zones in real-time based on actual demand and predictive analysis, eliminating wasted space.',
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary drop-shadow-lg" />,
    title: 'Outcome Correlation Engine',
    description: 'We move beyond simple occupancy to correlate spatial configurations with your business KPIs, providing a clear "Space ROI" and enabling data-driven environmental design.',
  },
  {
    icon: <Users className="h-10 w-10 text-primary drop-shadow-lg" />,
    title: 'Cultural-Behavioral Integration',
    description: 'Our proprietary ML layer is trained on Indonesian work patterns, adapting to prayer times, "ngopi" culture, and flexible schedules to foster a true sense of "kekeluargaan".',
  },
  {
    icon: <Smile className="h-10 w-10 text-primary drop-shadow-lg" />,
    title: 'Automated Well-being',
    description: 'Our system automatically adjusts lighting, HVAC, and airflow based on real-time occupancy and environmental data to create optimal conditions for focus, health, and employee satisfaction.',
  },
  {
    icon: <Bot className="h-10 w-10 text-primary drop-shadow-lg" />,
    title: 'Behavioral Gravity Modeling',
    description: 'A breakthrough concept that allocates resources based on a zone\'s "gravitational pull" on human interaction, not just its physical size, ensuring optimal flow and resource usage.',
  },
];

export function ServicesSection() {
    return (
        <section id="services" className="relative overflow-hidden py-24 md:py-32 bg-background">
             <div className="absolute inset-0 bg-hyper-realistic opacity-70" />
             <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background/80" />
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">An Adaptive Intelligence Platform</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Our comprehensive suite of services transforms any physical workplace into a self-optimizing environment that drives performance and enhances well-being.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card key={index} className="group relative overflow-hidden text-center flex flex-col bg-card/60 backdrop-blur-lg border border-border/20 shadow-xl hover:shadow-accent/30 hover:scale-[1.03] transition-all duration-300 transform">
                             <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <CardHeader className="flex-shrink-0 z-10">
                                <div className="mx-auto bg-primary/10 rounded-xl p-4 w-fit mb-4 group-hover:scale-110 transition-transform ring-1 ring-primary/30 group-hover:shadow-[0_0_20px_rgba(var(--primary),0.7)]">
                                    {service.icon}
                                </div>
                                <CardTitle className="font-headline text-foreground">{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow z-10">
                                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
