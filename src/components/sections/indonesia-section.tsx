import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, ShieldCheck, Waves, Globe, Building } from "lucide-react";

const features = [
  {
    icon: <Zap className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Infrastructure Resilience",
    description: "Our edge-first architecture with 72-hour local data buffering is designed to handle unreliable power and intermittent connectivity, ensuring your workspace intelligence never goes offline."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Regulatory Alignment",
    description: "Built for UU PDP compliance with on-device anonymization and data residency in Jakarta, we make it easy to adopt cutting-edge AI while respecting Indonesian data privacy laws."
  },
  {
    icon: <Waves className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Cultural Integration",
    description: "From a Bahasa-first interface to models trained on local work patterns like 'ngopi' culture and prayer times, our platform feels intuitive and natural to your Indonesian team."
  },
  {
    icon: <Globe className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Economic Adaptation",
    description: "SME-friendly pricing, including 'Pay-per-optimization' and HaaS models, ensures accessibility. We partner with local banks for bundled financing options."
  },
  {
    icon: <Building className="h-8 w-8 text-primary drop-shadow-lg" />,
    title: "Local Partnerships",
    description: "Deep integrations with Gojek, Tokopedia, and major banks, plus a reseller network of local system integrators, create a connected ecosystem for unparalleled service."
  }
];

export function IndonesiaSection() {
  return (
    <section id="indonesia" className="relative overflow-hidden py-24 md:py-32 bg-background">
       <div className="absolute -right-40 -top-40 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse" />
       <div className="absolute -left-40 bottom-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse animation-delay-3000" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">Re-Engineered for Indonesia</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            We didn't just translate our product; we rebuilt it from the ground up for Indonesia's unique infrastructure realities, regulatory landscape, and rich cultural context.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {features.map((feature, index) => (
            <Card key={index} className="group relative flex flex-col text-center items-center bg-card/60 backdrop-blur-lg border border-border/20 shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-2 transform">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 ring-1 ring-primary/30 shadow-inner">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-muted-foreground">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
           <Card className="group relative md:col-span-2 lg:col-span-1 flex flex-col text-center items-center bg-primary/10 backdrop-blur-lg border border-primary/20 shadow-2xl shadow-primary/20 transition-all duration-300 hover:-translate-y-2 transform hover:shadow-primary/40">
              <CardHeader>
                <div className="mx-auto bg-background/20 rounded-full p-4 w-fit mb-4 group-hover:scale-110 transition-all duration-300 ring-1 ring-primary/50 shadow-lg">
                    <Zap className="h-8 w-8 text-primary drop-shadow-lg" />
                </div>
                <CardTitle className="font-headline text-primary">A Uniquely Indonesian Advantage</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-foreground/70">Our local data advantage, infrastructure resilience, regulatory compliance, strategic partnerships, and deep cultural intelligence create an unmatched moat in the Indonesian market.</CardDescription>
              </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
