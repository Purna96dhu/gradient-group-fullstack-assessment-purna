interface TicketSectionProps {
  eventTitle: string;
}

const TicketSection = ({ eventTitle }: TicketSectionProps) => {
  return (
    <section className="py-24 md:py-32 bg-section-gradient">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Secure Your Spot
          </h2>
          <p className="font-body text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Don't miss out on {eventTitle}. Register today and join us for an unforgettable experience.
          </p>

          {/* Placeholder ticket section as per requirements */}
          <div className="bg-card rounded-2xl shadow-elevated p-8 md:p-12 border border-border">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left">
                <p className="text-accent font-semibold uppercase tracking-wide mb-2">
                  General Admission
                </p>
                <p className="font-display text-4xl font-bold text-foreground">
                  $299
                </p>
                <p className="text-muted-foreground mt-1">
                  Full event access included
                </p>
              </div>

              <button className="px-10 py-4 bg-accent text-accent-foreground font-semibold text-lg rounded-lg hover:bg-accent/90 transition-all duration-300 shadow-glow hover:shadow-[0_0_60px_hsl(38_92%_50%/0.4)]">
                Get Tickets
              </button>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-8 pt-8 border-t border-border">
              Ticket sales opening soon. Stay tuned for updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TicketSection;
