import { EventData } from "@/types/event";
import { MapPin, Building2, Shirt } from "lucide-react";

interface DetailsSectionProps {
  details: EventData['details'];
}

const DetailsSection = ({ details }: DetailsSectionProps) => {
  return (
    <section className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Info Cards */}
            <div className="space-y-6">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
                Event Details
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-5 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                  <Building2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Venue</h3>
                    <p className="text-primary-foreground/80">{details.venue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                  <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Address</h3>
                    <p className="text-primary-foreground/80">{details.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                  <Shirt className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Dress Code</h3>
                    <p className="text-primary-foreground/80">{details.dresscode}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Description */}
            <div className="bg-primary-foreground/5 rounded-2xl p-8 md:p-10 backdrop-blur-sm border border-primary-foreground/10">
              <h3 className="font-display text-2xl font-semibold mb-6">
                What to Expect
              </h3>
              <p className="font-body text-lg text-primary-foreground/90 leading-relaxed">
                {details.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailsSection;
