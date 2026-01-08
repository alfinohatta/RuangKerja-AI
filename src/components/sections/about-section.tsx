import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MoveRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const csfComponents = [
  {
    title: "Spatial Graph Engine",
    description: "Instead of 3D maps, we build a weighted directed graph where nodes are functional zones (workstations, pantries, prayer rooms) and edges represent transition probabilities based on time, role, and historical data. This allows us to predict movement and anticipate needs with unparalleled precision."
  },
  {
    title: "Cultural-Behavioral Layer (CBL)",
    description: "A proprietary ML layer trained exclusively on Indonesian workplace data. It understands prayer times, 'ngopi' culture, and flexible arrival patterns, making the system feel intuitive and deeply aligned with your local team's rhythms."
  },
  {
    title: "Outcome Correlation Engine",
    description: "We move beyond simple occupancy to correlate spatial configurations with your actual business KPIs. Our platform A/B tests layouts and generates 'Space ROI' reports, showing exactly how your physical environment impacts performance, productivity, and profit."
  }
]

export function AboutSection() {
    return (
        <section id="about" className="relative border-t border-b border-border/20 overflow-hidden py-24 md:py-32 bg-background">
             <div className="absolute inset-0 z-0 bg-hyper-realistic opacity-50"/>
             <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background z-0"/>
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">From Static Maps to Living Systems</h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-4xl mx-auto">
                        Traditional spatial intelligence maps the world for machines. RuangKerja AI breaks from this paradigm. We build Workspace Cognition Systems—AI that understands how Indonesian organizations actually use their physical spaces, then dynamically optimizes them in real-time for productivity, well-being, and cultural alignment. We treat workspaces not as static floor plans, but as living, breathing ecosystems.
                    </p>
                </div>

                 <div className="mb-20">
                    <Card className="shadow-2xl bg-card/60 backdrop-blur-lg border border-border/20 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-primary/10">
                        <CardHeader>
                            <CardTitle className="text-center font-headline text-3xl text-foreground">A Fundamental Break from Traditional Models</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow className="border-border/50">
                                        <TableHead className="w-1/3 text-muted-foreground font-bold">Dimension</TableHead>
                                        <TableHead className="w-1/3 text-muted-foreground">Traditional Assumption</TableHead>
                                        <TableHead className="w-1/3 font-bold text-primary">RuangKerja AI's Breakthrough</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <TableRow className="border-border/50">
                                        <TableCell className="font-medium text-foreground">Core Purpose</TableCell>
                                        <TableCell>Maps are static, consumed by machines</TableCell>
                                        <TableCell>Spaces are dynamic, optimized for humans</TableCell>
                                    </TableRow>
                                    <TableRow className="border-border/50">
                                        <TableCell className="font-medium text-foreground">Value Proposition</TableCell>
                                        <TableCell>Data ownership equals token value</TableCell>
                                        <TableCell>Insights ownership equals productivity gains</TableCell>
                                    </TableRow>
                                    <TableRow className="border-border/50">
                                        <TableCell className="font-medium text-foreground">Core Metric</TableCell>
                                        <TableCell>Geospatial accuracy is paramount</TableCell>
                                        <TableCell>Behavioral relevance supersedes geometric precision</TableCell>
                                    </TableRow>
                                     <TableRow className="border-border/50">
                                        <TableCell className="font-medium text-foreground">Architecture</TableCell>
                                        <TableCell>Decentralization for its own sake</TableCell>
                                        <TableCell>Hybrid architecture for Indonesia's infrastructure</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>

                <div className="text-center mb-12">
                    <h3 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl mb-2 text-foreground">The Cognitive Spatial Fabric (CSF)</h3>
                     <p className="mt-2 text-lg text-muted-foreground max-w-3xl mx-auto">
                        Our core innovation is the "Cognitive Spatial Fabric"—a hybrid edge-cloud architecture that models your workspace as a dynamic probability field of human needs, ensuring optimal conditions for peak performance.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {csfComponents.map((component, i) => (
                        <Card key={component.title} className="relative overflow-hidden bg-card/60 backdrop-blur-lg border border-border/20 shadow-xl hover:shadow-primary/30 hover:-translate-y-2 transition-all duration-300 group">
                             <div className={`absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 animate-pulse ${i % 2 === 0 ? 'bg-primary' : 'bg-accent'}`} />
                            <CardHeader>
                                <CardTitle className="font-headline text-foreground">{component.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-muted-foreground">{component.description}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                 <div className="mt-24 text-center p-8 bg-card/30 backdrop-blur-md rounded-lg shadow-inner border border-border/20">
                    <h3 className="font-headline text-2xl font-bold tracking-tight sm:text-3xl mb-4 text-foreground">New Mechanism: The Behavioral Gravity Model</h3>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-lg">
                        <div className="md:w-1/3 text-right p-4">
                           <p className="text-muted-foreground">Traditional approaches focus on geometric precision, mapping every square meter.</p>
                           <p className="font-bold text-foreground mt-2">Static & Inflexible</p>
                        </div>
                        <div className="flex-shrink-0 mx-4 text-primary">
                           <MoveRight className="h-16 w-16 drop-shadow-[0_0_15px_theme(colors.primary)]" />
                        </div>
                        <div className="md:w-1/3 text-left p-4">
                             <p className="text-muted-foreground">We model behavioral gravity, allocating resources based on a zone's "gravitational pull" on human interaction—a function of flow, dwell time, and outcome correlation.</p>
                             <p className="font-bold text-foreground mt-2">Dynamic & Outcome-Driven</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
