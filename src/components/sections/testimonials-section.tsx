import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Andi Wijaya",
    title: "CEO, Fintech Jaya",
    quote: "RuangKerja AI didn't just give us data; it gave us a 18% productivity boost. Our office now adapts to our team's rhythm, not the other way around. It's a game-changer for Indonesian businesses.",
    avatar: "AW",
  },
  {
    name: "Siti Rahayu",
    title: "Head of Operations, Manufaktur Hebat",
    quote: "The 'Pay-per-optimization' model was key for us. We saw a 12% reduction in picking time at our warehouse within the first quarter. The system paid for itself.",
    avatar: "SR",
  },
  {
    name: "Budi Santoso",
    title: "CTO, Media Kreatif",
    quote: "As a tech leader, the edge-first architecture gave me peace of mind. The system is resilient to our building's connectivity issues, and the on-device anonymization meets our strict data privacy standards.",
    avatar: "BS",
  },
  {
    name: "Dewi Lestari",
    title: "HR Director, Nusantara Group",
    quote: "The well-being features are incredible. Our employee satisfaction scores for the work environment have increased by 30% since we implemented RuangKerja AI. Our team feels heard and cared for.",
    avatar: "DL",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-t border-border/20 overflow-hidden py-24 md:py-32 bg-background">
      <div className="absolute inset-0 bg-hyper-realistic opacity-40" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">What Our Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Real results from innovative Indonesian companies.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4 h-full">
                  <Card className="relative h-full flex flex-col bg-card/60 backdrop-blur-lg border border-border/20 shadow-lg hover:shadow-accent/40 transition-all duration-300 transform hover:-translate-y-1">
                    <CardContent className="flex flex-col items-center text-center justify-center p-8 flex-grow">
                       <p className="text-muted-foreground mb-8 flex-grow italic text-base">"{testimonial.quote}"</p>
                       <div className="flex items-center gap-4">
                          <Avatar className="h-14 w-14 shadow-lg ring-2 ring-primary/50">
                            <AvatarFallback className="bg-primary/20 text-primary font-bold text-xl">{testimonial.avatar}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-lg text-foreground">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                       </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="shadow-lg bg-background/80 border-border/50 hover:bg-primary/20 text-foreground" />
          <CarouselNext className="shadow-lg bg-background/80 border-border/50 hover:bg-primary/20 text-foreground" />
        </Carousel>
      </div>
    </section>
  );
}
