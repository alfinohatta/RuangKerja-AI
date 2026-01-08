import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does RuangKerja AI handle employee privacy?",
    answer:
      "Privacy is at the core of our design. We use on-device anonymization and federated learning, meaning no personally identifiable raw data ever leaves your premises. Our system analyzes behavioral patterns, not individuals. We are fully compliant with UU PDP regulations.",
  },
  {
    question: "What happens if our building's internet connection fails?",
    answer:
      "Our edge-first architecture is built for Indonesia's infrastructure realities. All critical AI processing happens on local, battery-backed edge nodes. The system can operate fully offline for up to 72 hours, continuing to optimize your space and buffering data to sync once connectivity is restored.",
  },
  {
    question: "Is this system affordable for a mid-sized Indonesian company?",
    answer:
      "Yes. We offer flexible Hardware-as-a-Service (HaaS) leasing models to eliminate large upfront capital expenditures. Furthermore, our innovative outcome-based pricing models, like the 'Productivity Guarantee' and 'Energy Savings Pass-Through', directly align our fees with the value we create for you.",
  },
  {
    question: "How is this different from other smart building or workplace analytics tools?",
    answer:
      "Three key things: 1) We are predictive and self-optimizing, not just a reactive dashboard. 2) Our Cultural-Behavioral Layer is trained specifically on Indonesian work patterns, making it uniquely effective here. 3) Our Outcome Correlation Engine links space optimization directly to your business KPIs, proving ROI.",
  },
  {
    question: "What kind of hardware needs to be installed?",
    answer:
      "Our system uses a network of our proprietary Cognitive Nodes (CNS-1), which are small, low-power devices with thermal and RGB sensors, and Environmental Sensor Arrays. These are installed discreetly by our certified partners. For a typical office, installation is minimally disruptive and can be done outside of work hours.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-hyper-realistic opacity-20" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Have questions? We have answers. Here are some of the most common
            inquiries we receive.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b-2 border-primary/30">
                <AccordionTrigger className="text-left font-headline text-lg text-foreground hover:no-underline hover:text-accent">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
