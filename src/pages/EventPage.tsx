import { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { EventData } from "@/types/event";
import EventNav from "@/components/event/EventNav";
import HeroSection from "@/components/event/HeroSection";
import IntroSection from "@/components/event/IntroSection";
import AgendaSection from "@/components/event/AgendaSection";
import SpeakersSection from "@/components/event/SpeakersSection";
import DetailsSection from "@/components/event/DetailsSection";
import FAQSection from "@/components/event/FAQSection";
import TicketSection from "@/components/event/TicketSection";
import { Loader2 } from "lucide-react";

const EventPage = () => {
  const { eventSlug } = useParams<{ eventSlug: string }>();
  const [event, setEvent] = useState<EventData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvent = async () => {
      if (!eventSlug) {
        setError("No event specified");
        setLoading(false);
        return;
      }

      try {
        console.log(`Fetching event: ${eventSlug}`);
        
        const { data, error: fnError } = await supabase.functions.invoke('get-event', {
          body: null,
          headers: {
            'Content-Type': 'application/json',
          },
        });

        // Since we're using GET params, we need to call the function differently
        const response = await fetch(
          `https://zceiovszpdazapazofpu.supabase.co/functions/v1/get-event?slug=${eventSlug}`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        if (!response.ok) {
          if (response.status === 404) {
            setError("Event not found");
          } else {
            setError("Failed to load event");
          }
          setLoading(false);
          return;
        }

        const eventData = await response.json();
        console.log('Event data received:', eventData);
        setEvent(eventData);
      } catch (err) {
        console.error('Error fetching event:', err);
        setError("Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [eventSlug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-accent animate-spin" />
          <p className="font-body text-muted-foreground">Loading event...</p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold text-foreground mb-4">
            {error || "Event not found"}
          </h1>
          <p className="text-muted-foreground mb-8">
            The event you're looking for doesn't exist or has been removed.
          </p>
          <a 
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors"
          >
            Back to Events
          </a>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <EventNav currentSlug={eventSlug || ''} />
      <HeroSection event={event} />
      <IntroSection introduction={event.introduction} />
      <AgendaSection agenda={event.agenda} />
      <SpeakersSection speakers={event.speakers} />
      <DetailsSection details={event.details} />
      <FAQSection faqs={event.faqs} />
      <TicketSection eventTitle={event.title} />
      
      {/* Footer */}
      <footer className="py-8 bg-primary text-primary-foreground/60 text-center">
        <p className="font-body text-sm">
          © 2025 Gradient Group. All rights reserved.
        </p>
      </footer>
    </main>
  );
};

export default EventPage;
