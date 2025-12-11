import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

interface EventSummary {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  location: string;
}

const Index = () => {
  const [events, setEvents] = useState<EventSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          'https://zceiovszpdazapazofpu.supabase.co/functions/v1/get-event',
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setEvents(data.events || []);
        }
      } catch (err) {
        console.error('Error fetching events:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 opacity-0 animate-fade-up" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            Upcoming Events
          </h1>
          <p className="font-body text-xl text-primary-foreground/80 max-w-2xl mx-auto opacity-0 animate-fade-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            Discover inspiring conferences and events designed to elevate your skills and expand your network.
          </p>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent" />
            </div>
          ) : events.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {events.map((event, index) => (
                <Link
                  key={event.id}
                  to={`/event/${event.slug}`}
                  className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 border border-border opacity-0 animate-fade-up"
                  style={{ animationDelay: `${0.3 + index * 0.1}s`, animationFillMode: 'forwards' }}
                >
                  <div className="p-8">
                    <p className="text-accent font-semibold uppercase tracking-wide text-sm mb-2">
                      {event.subtitle}
                    </p>
                    <h2 className="font-display text-3xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors">
                      {event.title}
                    </h2>
                    
                    <div className="flex flex-col gap-2 text-muted-foreground mb-6">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-accent" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-accent" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center text-accent font-semibold group-hover:gap-3 gap-2 transition-all">
                      <span>View Event</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No events available at this time.</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-primary text-primary-foreground/60 text-center">
        <p className="font-body text-sm">
          © 2025 Gradient Group. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Index;
