import { Layers, Cpu, Cloud, BrainCircuit, BarChart, Bot, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


const layers = [
  {
    icon: <Layers className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Sensor Layer",
    description: "A distributed network of Cognitive Nodes, environmental sensors, and privacy-preserving presence tags gathers real-time behavioral and environmental data. This forms the nervous system of your workspace."
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Edge Layer",
    description: "On-premise AI processing with TensorFlow Lite ensures instant decision-making and resilience. Our edge-first design guarantees functionality even with intermittent connectivity, buffering data locally for up to 72 hours."
  },
  {
    icon: <Cloud className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Cloud Layer",
    description: "Powered by AWS in Jakarta for data residency, our cloud layer handles multi-tenant orchestration, long-term knowledge graph storage, and the powerful Outcome Correlation Engine that links space to performance."
  }
];

const models = [
    {
        icon: <BrainCircuit className="text-primary"/>,
        name: "ZoneMapper",
        purpose: "Converts raw sensor feeds into our dynamic spatial graph.",
        architecture: "CNN + Transformer (efficientnet-b3 + DETR)"
    },
    {
        icon: <BarChart className="text-accent"/>,
        name: "BehaviorForecaster",
        purpose: "Predicts occupancy, movement, and interaction patterns.",
        architecture: "LSTM + Attention (trained on Indonesian office data)"
    },
    {
        icon: <Sparkles className="text-primary"/>,
        name: "ComfortOptimizer",
        purpose: "Maps environmental inputs to occupant satisfaction.",
        architecture: "Multi-head regression"
    },
    {
        icon: <Bot className="text-accent"/>,
        name: "CulturalAdaptor",
        purpose: "Applies Indonesian-specific behavioral rules and priors.",
        architecture: "Rule-based + fine-tuned BERT (Indonesian)"
    }
]

export function TechnologySection() {
  return (
    <section id="technology" className="relative border-t border-b border-border/20 overflow-hidden py-24 md:py-32 bg-background">
        <div className="absolute inset-0 bg-hyper-realistic" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background z-0"/>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">Our Hybrid Edge-Cloud Architecture</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Our technology is built on a robust, three-tiered stack designed for the realities of Indonesian infrastructure, ensuring reliability, speed, and data privacy.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {layers.map((layer, index) => (
            <Card key={index} className="flex flex-col bg-card/60 backdrop-blur-lg border border-border/20 shadow-xl hover:shadow-primary/30 transition-shadow duration-300 group transform hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:scale-110 transition-transform duration-300 ring-1 ring-primary/30 shadow-inner">
                    {layer.icon}
                  </div>
                  <CardTitle className="font-headline text-foreground">{layer.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-muted-foreground">{layer.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-24">
           <div className="text-center mb-12">
                <h3 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-foreground">Core AI/ML Models</h3>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Our platform is powered by a suite of proprietary models, each designed for a specific purpose within the workspace ecosystem.
                </p>
            </div>
            <Card className="shadow-2xl overflow-hidden bg-card/60 backdrop-blur-lg border border-border/20 transform hover:-translate-y-1 hover:shadow-primary/10 transition-all duration-300">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent border-b border-border/50">
                            <TableHead className="w-[200px] text-muted-foreground font-bold">Model</TableHead>
                            <TableHead className="text-muted-foreground font-bold">Purpose</TableHead>
                            <TableHead className="text-muted-foreground font-bold">Architecture</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {models.map(model => (
                            <TableRow key={model.name} className="transition-colors hover:bg-primary/5 border-b border-border/50 last:border-b-0">
                                <TableCell className="font-medium flex items-center gap-3 text-foreground">
                                    {model.icon}
                                    {model.name}
                                </TableCell>
                                <TableCell className="text-muted-foreground">{model.purpose}</TableCell>
                                <TableCell className="font-mono text-xs text-muted-foreground/80">{model.architecture}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>
        </div>
      </div>
    </section>
  );
}
