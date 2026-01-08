import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative overflow-hidden border-t border-border/20">
      <div className="absolute inset-0 bg-hyper-realistic opacity-40" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">
            Get in Touch
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Have a question or want to discuss how RuangKerja AI can transform your workspace? We'd love to hear from you.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <Card className="bg-card/60 backdrop-blur-xl border border-border/20 shadow-2xl hover:shadow-primary/30 transition-all duration-500">
            <CardHeader>
              <CardTitle className="font-headline text-3xl text-center text-foreground">Send us a Message</CardTitle>
              <CardDescription className="text-center text-muted-foreground">Our team will get back to you shortly.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="space-y-2">
                  <Input id="name" placeholder="Your Name" className="bg-input/70 h-12 text-base" />
                </div>
                <div className="space-y-2">
                  <Input id="email" type="email" placeholder="Your Email" className="bg-input/70 h-12 text-base" />
                </div>
                <div className="space-y-2">
                  <Textarea id="message" placeholder="Your Message" rows={6} className="bg-input/70 text-base" />
                </div>
                <div className="text-center pt-4">
                  <Button size="lg" type="submit" className="w-full md:w-auto shadow-[0_4px_20px_rgba(var(--primary)/0.4)] hover:shadow-[0_6px_30px_rgba(var(--primary)/0.6)] transition-all duration-300 transform hover:-translate-y-px">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
