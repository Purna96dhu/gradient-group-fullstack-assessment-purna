import { Speaker } from "@/types/event";

interface SpeakersSectionProps {
  speakers: Speaker[];
}

const SpeakersSection = ({ speakers }: SpeakersSectionProps) => {
  // Limit to 6 speakers as per requirements
  const displaySpeakers = speakers.slice(0, 6);

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Speakers
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn from industry leaders and visionaries shaping the future
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {displaySpeakers.map((speaker, index) => (
            <div 
              key={speaker.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2"
              style={{ 
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Speaker Image */}
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={speaker.imageUrl}
                  alt={speaker.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Speaker Info */}
              <div className="p-6 text-center">
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">
                  {speaker.name}
                </h3>
                <p className="font-body text-accent font-medium mb-1">
                  {speaker.title}
                </p>
                <p className="font-body text-sm text-muted-foreground">
                  {speaker.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpeakersSection;
