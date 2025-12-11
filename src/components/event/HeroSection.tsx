import { EventData } from "@/types/event";
import heroImage from "@/assets/hero-event.jpg";
import { Calendar, Clock, MapPin } from "lucide-react";

interface HeroSectionProps {
  event: EventData;
}

const HeroSection = ({ event }: HeroSectionProps) => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p 
            className="text-accent font-semibold tracking-widest uppercase mb-4 opacity-0 animate-fade-up"
            style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
          >
            {event.subtitle}
          </p>
          
          <h1 
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-8 opacity-0 animate-fade-up"
            style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
          >
            {event.title}
          </h1>

          {/* Event Meta */}
          <div 
            className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-primary-foreground/90 mb-10 opacity-0 animate-fade-up"
            style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-accent" />
              <span className="font-body text-lg">{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" />
              <span className="font-body text-lg">{event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-accent" />
              <span className="font-body text-lg">{event.location}</span>
            </div>
          </div>

          {/* CTA Button */}
          <div 
            className="opacity-0 animate-fade-up"
            style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
          >
            <button className="inline-flex items-center justify-center px-8 py-4 bg-accent text-accent-foreground font-semibold text-lg rounded-lg hover:bg-accent/90 transition-all duration-300 shadow-glow hover:shadow-[0_0_60px_hsl(38_92%_50%/0.4)]">
              Get Tickets
            </button>
            <p className="text-primary-foreground/60 text-sm mt-3">
              Limited spots available
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-accent rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
