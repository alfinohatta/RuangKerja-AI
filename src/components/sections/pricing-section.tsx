import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Cpu, HardDrive, Package } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


const tiers = [
  {
    name: "Starter",
    price: "8.5jt",
    priceSuffix: "/ bulan",
    features: [
      "Up to 50 CNS-1 nodes",
      "Basic analytics dashboard",
      "Single building support",
      "Standard support"
    ],
    buttonText: "Get Started"
  },
  {
    name: "Professional",
    price: "25jt",
    priceSuffix: "/ bulan",
    isPopular: true,
    features: [
      "Up to 200 nodes",
      "Full Cognitive Spatial Fabric stack",
      "API access & integrations",
      "Dedicated account manager"
    ],
    buttonText: "Contact Sales"
  },
  {
    name: "Enterprise",
    price: "Custom",
    priceSuffix: "",
    features: [
      "Unlimited nodes & sites",
      "Multi-site orchestration",
      "Custom ML model training",
      "Outcome-based pricing options"
    ],
    buttonText: "Contact Us"
  }
];

const hardwareTiers = [
    {
        icon: <Cpu className="h-8 w-8 text-primary drop-shadow-lg"/>,
        name: "Cognitive Node (CNS-1)",
        price: "2.5jt",
        description: "Edge AI processor, thermal+RGB camera, IMU, LoRaWAN, 72-hour battery. Purchase includes a 3-year warranty.",
        leasePrice: "85rb / bulan (36-month lease)"
    },
    {
        icon: <HardDrive className="h-8 w-8 text-primary drop-shadow-lg"/>,
        name: "Gateway Unit",
        price: "4.5jt",
        description: "Local compute hub with 1TB storage, 4G/5G, LoRaWAN, and WiFi connectivity.",
        leasePrice: "Contact for leasing"
    },
    {
        icon: <Package className="h-8 w-8 text-primary drop-shadow-lg"/>,
        name: "Environmental Array",
        price: "850rb",
        description: "Sensor suite for CO2, VOC, humidity, temperature, and more.",
        leasePrice: "Contact for leasing"
    }
]

export function PricingSection() {
  return (
    <section id="pricing" className="relative border-t border-b border-border/20 overflow-hidden py-24 md:py-32 bg-background">
       <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-background/30 via-transparent to-transparent z-0"/>
       <div className="absolute inset-0 bg-hyper-realistic opacity-30" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">Flexible Pricing for Every Organization</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            From growing SMEs to large enterprises, we have a plan that fits your scale and goals. Explore our PaaS, HaaS, and innovative outcome-based models.
          </p>
        </div>

        <Tabs defaultValue="paas" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-12 shadow-inner bg-card/50 border-border/50 backdrop-blur-sm">
                <TabsTrigger value="paas" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-md">Platform (PaaS)</TabsTrigger>
                <TabsTrigger value="haas" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-[state=active]:shadow-md">Hardware (HaaS)</TabsTrigger>
            </TabsList>
            <TabsContent value="paas">
                <div className="grid lg:grid-cols-3 gap-8 items-stretch">
                  {tiers.map((tier) => (
                    <Card key={tier.name} className={`relative flex flex-col transition-all duration-300 bg-card/60 backdrop-blur-lg border border-border/20 shadow-xl hover:shadow-2xl ${tier.isPopular ? 'border-primary/50 shadow-primary/30 scale-[1.03]' : 'hover:-translate-y-2'}`}>
                       {tier.isPopular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase px-3 py-1 rounded-full shadow-[0_0_15px_rgba(var(--primary),0.8)]">Most Popular</div>}
                      <CardHeader className="text-center pt-8">
                        <CardTitle className="font-headline text-2xl text-foreground">{tier.name}</CardTitle>
                        <CardDescription className="py-2">
                          <span className="text-5xl font-bold text-foreground">{tier.price}</span>
                          {tier.priceSuffix && <span className="text-muted-foreground">{tier.priceSuffix}</span>}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <ul className="space-y-4">
                          {tier.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3">
                              <Check className="h-5 w-5 text-accent flex-shrink-0" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full shadow-md hover:shadow-lg transition-shadow" variant={tier.isPopular ? 'default' : 'outline'}>{tier.buttonText}</Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
            </TabsContent>
            <TabsContent value="haas">
                <div className="grid lg:grid-cols-3 gap-8">
                    {hardwareTiers.map((tier) => (
                         <Card key={tier.name} className="flex flex-col bg-card/60 backdrop-blur-lg border border-border/20 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                            <CardHeader className="items-center text-center">
                                <div className="p-4 bg-primary/10 rounded-lg mb-4 ring-1 ring-primary/30 shadow-inner">{tier.icon}</div>
                                <CardTitle className="font-headline text-2xl pt-4 text-foreground">{tier.name}</CardTitle>
                                 <CardDescription className="pt-2">
                                    <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="text-center flex-grow">
                               <p className="text-muted-foreground">{tier.description}</p>
                            </CardContent>
                             <CardFooter className="flex-col items-center justify-center">
                                <p className="text-sm font-bold text-foreground/80 mb-4">{tier.leasePrice}</p>
                                <Button className="w-full shadow-md" variant="outline">Lease or Purchase</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </TabsContent>
        </Tabs>
        
        <div className="text-center mt-20">
            <h3 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-foreground">Innovative & Outcome-Based Models</h3>
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                 <Card className="bg-card/60 backdrop-blur-lg border border-border/20 shadow-lg hover:shadow-accent/30 transition-shadow duration-300 transform hover:-translate-y-1">
                    <CardHeader>
                        <CardTitle className="text-foreground">Productivity Guarantee</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="text-muted-foreground">We're confident in our results. We offer a 5% fee refund if our platform doesn't improve your measured productivity by at least 10% within the first six months.</CardDescription>
                    </CardContent>
                 </Card>
                 <Card className="bg-card/60 backdrop-blur-lg border border-border/20 shadow-lg hover:shadow-accent/30 transition-shadow duration-300 transform hover:-translate-y-1">
                    <CardHeader>
                        <CardTitle className="text-foreground">Energy Savings Pass-Through</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="text-muted-foreground">Our fee covers 50% of your verified HVAC and lighting savings. We only win when you save money, aligning our incentives directly with your bottom line.</CardDescription>
                    </CardContent>
                 </Card>
            </div>
        </div>
      </div>
    </section>
  );
}
