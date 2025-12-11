import { Link } from "react-router-dom";

interface EventNavProps {
  currentSlug: string;
}

const EventNav = ({ currentSlug }: EventNavProps) => {
  const events = [
    { slug: "tech-summit-2025", name: "Tech Summit" },
    { slug: "design-conference-2025", name: "Design Conference" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-display text-xl font-bold text-foreground hover:text-accent transition-colors">
            Gradient Group
          </Link>

          <div className="flex items-center gap-4">
            {events.map((event) => (
              <Link
                key={event.slug}
                to={`/event/${event.slug}`}
                className={`font-body text-sm px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentSlug === event.slug
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {event.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default EventNav;
