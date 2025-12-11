import { EventData } from "@/types/event";

interface IntroSectionProps {
  introduction: EventData['introduction'];
}

const IntroSection = ({ introduction }: IntroSectionProps) => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8">
            {introduction.headline}
          </h2>
          <p className="font-body text-xl md:text-2xl text-muted-foreground leading-relaxed">
            {introduction.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
