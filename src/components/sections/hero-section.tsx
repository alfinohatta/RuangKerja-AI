import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-hyper-realistic" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-primary/10 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-accent/10 rounded-full blur-[120px] animate-pulse animation-delay-4000" />
      </div>
      <div className="container mx-auto px-4 md:px-6 z-10 text-center">
        <div className="relative max-w-4xl mx-auto bg-card/50 backdrop-blur-xl p-8 md:p-12 rounded-2xl shadow-2xl border border-border/20 overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-primary/20">
          <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/20 rounded-full blur-3xl opacity-50 animate-pulse" />
          <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/20 rounded-full blur-3xl opacity-50 animate-pulse animation-delay-2000" />
          
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-foreground animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Indonesia's First Adaptive Workspace Intelligence
          </h1>
          <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl mb-10 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            We build Workspace Cognition Systems that learn how your organization truly works. Our platform dynamically optimizes your environment for productivity, well-being, and cultural alignment—transforming your space into a living, breathing ecosystem.
          </p>
          <div className="flex gap-4 justify-center animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-400">
            <Button size="lg" variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_4px_20px_rgba(var(--primary)/0.4)] hover:shadow-[0_6px_30px_rgba(var(--primary)/0.6)] transition-all duration-300 transform hover:-translate-y-px">
              Discover Our Platform
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary bg-background/50 hover:bg-primary/20 hover:text-foreground hover:border-primary transition-all duration-300 transform hover:-translate-y-px">
              Request a Demo
            </Button>
          </div>
          <p className="mt-10 text-sm text-muted-foreground/80 animate-in fade-in slide-in-from-bottom-20 duration-1000 delay-600">
            Ruang kerja yang lebih cerdas, lebih manusiawi.
          </p>
        </div>
      </div>
    </section>
  );
}
