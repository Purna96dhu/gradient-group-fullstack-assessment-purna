import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Mock data for two different events
const events = {
  "tech-summit-2025": {
    id: "1",
    slug: "tech-summit-2025",
    title: "Tech Summit 2025",
    subtitle: "The Future of Innovation",
    date: "March 15, 2025",
    time: "9:00 AM - 6:00 PM",
    location: "San Francisco, CA",
    introduction: {
      headline: "Where Technology Meets Tomorrow",
      description: "Join us for an extraordinary day of innovation, networking, and discovery. Tech Summit 2025 brings together the brightest minds in technology to explore the trends shaping our future. From AI breakthroughs to sustainable tech solutions, experience keynotes, workshops, and connections that will transform your perspective."
    },
    details: {
      venue: "Moscone Center",
      address: "747 Howard Street, San Francisco, CA 94103",
      dresscode: "Business Casual",
      description: "Experience cutting-edge technology demonstrations, hands-on workshops, and networking opportunities with industry leaders. Our venue features state-of-the-art facilities, comfortable breakout spaces, and exceptional catering to fuel your day of discovery."
    },
    agenda: [
      { id: "1", time: "9:00 AM", title: "Registration & Welcome Coffee", description: "Check in and network with fellow attendees over artisan coffee and pastries." },
      { id: "2", time: "10:00 AM", title: "Opening Keynote: The AI Revolution", description: "Discover how artificial intelligence is reshaping industries and creating new possibilities.", speaker: "Dr. Sarah Chen" },
      { id: "3", time: "11:30 AM", title: "Panel: Sustainable Tech Solutions", description: "Industry leaders discuss the intersection of technology and environmental responsibility." },
      { id: "4", time: "12:30 PM", title: "Networking Lunch", description: "Connect with peers and speakers over a gourmet lunch experience." },
      { id: "5", time: "2:00 PM", title: "Workshop Sessions", description: "Choose from hands-on workshops covering AI, blockchain, cloud architecture, and more." },
      { id: "6", time: "4:00 PM", title: "Closing Keynote: Building Tomorrow", description: "A vision for the next decade of technological advancement.", speaker: "Marcus Johnson" },
      { id: "7", time: "5:30 PM", title: "Cocktail Reception", description: "End the day with drinks, appetizers, and meaningful conversations." }
    ],
    speakers: [
      { id: "1", name: "Dr. Sarah Chen", title: "Chief AI Officer", company: "TechVision Labs", imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
      { id: "2", name: "Marcus Johnson", title: "CEO & Founder", company: "FutureTech Inc", imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop" },
      { id: "3", name: "Elena Rodriguez", title: "VP of Engineering", company: "CloudScale", imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop" },
      { id: "4", name: "David Kim", title: "Director of Innovation", company: "NextGen Systems", imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" },
      { id: "5", name: "Amanda Foster", title: "Head of Product", company: "DataDriven", imageUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop" },
      { id: "6", name: "James Wilson", title: "CTO", company: "Quantum Labs", imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop" }
    ],
    faqs: [
      { id: "1", question: "What is included in the ticket price?", answer: "Your ticket includes access to all keynotes, panel discussions, workshop sessions, networking lunch, coffee breaks, and the evening cocktail reception." },
      { id: "2", question: "Is parking available at the venue?", answer: "Yes, the Moscone Center has multiple parking garages nearby. We recommend the 5th & Mission garage for closest access. Early bird parking rates apply before 9 AM." },
      { id: "3", question: "Can I get a refund if I cannot attend?", answer: "Full refunds are available up to 14 days before the event. After that, you may transfer your ticket to another attendee at no additional cost." },
      { id: "4", question: "Will sessions be recorded?", answer: "Yes, all keynotes and panel discussions will be recorded and made available to ticket holders within 48 hours after the event." },
      { id: "5", question: "Is there a dress code?", answer: "Business casual attire is recommended. Comfortable shoes are suggested as the venue is spacious and you'll be moving between sessions." }
    ],
    heroImage: "/hero-event.jpg"
  },
  "design-conference-2025": {
    id: "2",
    slug: "design-conference-2025",
    title: "Design Conference 2025",
    subtitle: "Crafting Digital Experiences",
    date: "April 22, 2025",
    time: "8:30 AM - 7:00 PM",
    location: "New York, NY",
    introduction: {
      headline: "Elevate Your Creative Vision",
      description: "Design Conference 2025 is the premier gathering for designers, creative directors, and UX professionals. Immerse yourself in a day of inspiration, learning, and collaboration. From emerging design trends to practical workshops, discover new ways to craft meaningful digital experiences."
    },
    details: {
      venue: "The Metropolitan Pavilion",
      address: "125 West 18th Street, New York, NY 10011",
      dresscode: "Smart Casual",
      description: "Set in the heart of Chelsea, our venue provides an inspiring backdrop for creativity. Enjoy curated design installations, interactive demos, and comfortable spaces designed for collaboration and conversation."
    },
    agenda: [
      { id: "1", time: "8:30 AM", title: "Doors Open & Breakfast", description: "Start your day with fresh pastries, specialty coffee, and morning networking." },
      { id: "2", time: "9:30 AM", title: "Opening Keynote: Design for Impact", description: "How design can drive meaningful change in products and communities.", speaker: "Lisa Park" },
      { id: "3", time: "11:00 AM", title: "The Future of UX", description: "Exploring emerging patterns and technologies reshaping user experiences." },
      { id: "4", time: "12:00 PM", title: "Design Thinking Workshop", description: "An interactive session on applying design thinking to complex challenges." },
      { id: "5", time: "1:00 PM", title: "Lunch & Gallery Walk", description: "Enjoy lunch while exploring our curated design exhibition." },
      { id: "6", time: "2:30 PM", title: "Panel: Inclusive Design", description: "Creating products that work for everyone, regardless of ability or background." },
      { id: "7", time: "4:00 PM", title: "Breakout Sessions", description: "Choose from specialized tracks: Brand Design, Product Design, or Motion Design." },
      { id: "8", time: "5:30 PM", title: "Closing Talk: The Art of Simplicity", description: "Finding elegance in restraint.", speaker: "Michael Torres" },
      { id: "9", time: "6:30 PM", title: "Evening Reception", description: "Celebrate with drinks, music, and connections." }
    ],
    speakers: [
      { id: "1", name: "Lisa Park", title: "Creative Director", company: "Design Studio NYC", imageUrl: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop" },
      { id: "2", name: "Michael Torres", title: "Principal Designer", company: "Minimal Co", imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop" },
      { id: "3", name: "Sophie Williams", title: "Head of UX", company: "Craft Digital", imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop" },
      { id: "4", name: "Ryan Patel", title: "Motion Design Lead", company: "Animate Labs", imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop" },
      { id: "5", name: "Christina Lee", title: "Brand Strategist", company: "BrandForward", imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop" },
      { id: "6", name: "Alex Morgan", title: "Product Designer", company: "Innovate UX", imageUrl: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop" }
    ],
    faqs: [
      { id: "1", question: "Are workshop materials provided?", answer: "Yes, all workshop materials including design tools, templates, and digital resources will be provided. Please bring your own laptop for hands-on sessions." },
      { id: "2", question: "Is there Wi-Fi at the venue?", answer: "High-speed Wi-Fi is available throughout the venue. Login credentials will be provided at registration." },
      { id: "3", question: "Can I bring a portfolio for feedback?", answer: "Absolutely! We encourage attendees to bring digital portfolios. Several speakers will be available during breaks for informal portfolio reviews." },
      { id: "4", question: "Are there vegetarian/vegan food options?", answer: "Yes, we cater to all dietary requirements. Please indicate your preferences during registration, and we'll ensure appropriate options are available." },
      { id: "5", question: "Will there be networking opportunities?", answer: "Networking is a key focus. Beyond scheduled breaks, we have dedicated networking sessions, a companion app for connecting with attendees, and facilitated introductions." }
    ],
    heroImage: "/hero-event.jpg"
  }
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const eventSlug = url.searchParams.get('slug');
    
    console.log(`[get-event] Received request for event: ${eventSlug}`);

    if (!eventSlug) {
      // Return list of available events
      const eventList = Object.values(events).map(e => ({
        id: e.id,
        slug: e.slug,
        title: e.title,
        subtitle: e.subtitle,
        date: e.date,
        location: e.location
      }));
      
      console.log(`[get-event] Returning event list with ${eventList.length} events`);
      
      return new Response(JSON.stringify({ events: eventList }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200
      });
    }

    const event = events[eventSlug as keyof typeof events];

    if (!event) {
      console.log(`[get-event] Event not found: ${eventSlug}`);
      return new Response(JSON.stringify({ error: 'Event not found' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 404
      });
    }

    console.log(`[get-event] Successfully returning event: ${event.title}`);
    
    return new Response(JSON.stringify(event), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200
    });
  } catch (error) {
    console.error('[get-event] Error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500
    });
  }
});
