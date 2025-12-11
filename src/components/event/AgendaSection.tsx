import { AgendaItem } from "@/types/event";
import { Clock } from "lucide-react";

interface AgendaSectionProps {
  agenda: AgendaItem[];
}

const AgendaSection = ({ agenda }: AgendaSectionProps) => {
  return (
    <section className="py-24 md:py-32 bg-section-gradient">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Event Agenda
            </h2>
            <p className="font-body text-lg text-muted-foreground">
              A full day of inspiration, learning, and connection
            </p>
          </div>

          <div className="space-y-1">
            {agenda.map((item, index) => (
              <div 
                key={item.id}
                className="group relative bg-card rounded-xl p-6 shadow-soft hover:shadow-card transition-all duration-300"
              >
                {/* Time indicator */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent/20 group-hover:bg-accent transition-colors duration-300 rounded-l-xl" />
                
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  {/* Time */}
                  <div className="flex items-center gap-2 text-accent font-semibold min-w-[120px]">
                    <Clock className="w-4 h-4" />
                    <span>{item.time}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="font-body text-muted-foreground">
                      {item.description}
                    </p>
                    {item.speaker && (
                      <p className="font-body text-sm text-accent mt-2">
                        Speaker: {item.speaker}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgendaSection;
