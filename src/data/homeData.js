export const homeData = {
  hero: {
    title: "Kashmir Specialists",
    tagline: "Srinagar · Gulmarg · Pahalgam · Sonmarg",
    cards: [
      { title: "India Tours", subtitle: "264 Tours • 666 Departures" },
      { title: "Women's Special Tours", subtitle: "47 Tours • 64 Departures" },
      { title: "Seniors' Special Tours", subtitle: "30 Tours • 46 Departures" },
    ],
  },
  destinations: [
    { name: "Europe", tourCount: "127 tours", icon: "Compass" },
    { name: "South East Asia", tourCount: "59 tours", icon: "MapPin" },
    { name: "Australia New Zealand", tourCount: "22 tours", icon: "Plane" },
    { name: "America", tourCount: "40 tours", icon: "TentTree" },
    { name: "Africa", tourCount: "12 tours", icon: "Trees" },
    { name: "Japan China Korea", tourCount: "27 tours", icon: "Waves" },
    { name: "Rajasthan", tourCount: "36 tours", icon: "MountainSnow" },
    { name: "Kerala", tourCount: "20 tours", icon: "Landmark" },
    { name: "Andaman", tourCount: "9 tours", icon: "ShipWheel" },
    { name: "Jammu and Kashmir", tourCount: "16 tours", icon: "Sun" },
    { name: "Leh Ladakh", tourCount: "14 tours", icon: "Sparkles" },
    { name: "Himachal", tourCount: "9 tours", icon: "Compass" },
  ],
  liveTours: {
    cards: [
      { destination: "Europe", liveTourCount: "9", color1: "#4A7BA7", color2: "#6BA3D0", color3: "#90C8E8", image: "/uploads/destinations/anthony-delanoix-Q0-fOL2nqZc-unsplash.jpg" },
      { destination: "South East Asia", liveTourCount: "4", color1: "#5A8FB5", color2: "#7BB3D8", color3: "#A0D8F0", image: "/uploads/destinations/aleksandra-b-wVtwlktxQE0-unsplash.jpg" },
      { destination: "Jammu and Kashmir", liveTourCount: "3", color1: "#6A9FC3", color2: "#8BC3E0", color3: "#B0E8F8", image: "/uploads/destinations/arif-khan-4hr8MStXT7s-unsplash.jpg" },
      { destination: "Leh Ladakh", liveTourCount: "3", color1: "#7AAFCB", color2: "#9BCDE8", color3: "#C0F0FF", image: "/uploads/destinations/ravi-sangar-GQX6LEHmNWI-unsplash.jpg" },
    ],
  },
  chinaPromo: {
    packages: [] /* cards come only from real packages in the admin */,
  },
  mostLovedTours: {
    promoDestinations: [
      { name: "Kashmir", days: "6 Days", price: "₹50,000" },
      { name: "Ladakh", days: "13 Days", price: "₹87,000" },
      { name: "Kerala", days: "6 Days", price: "₹35,000" },
    ],
    destinations: [] /* cards come only from real packages in the admin */,
  },
  trustReviews: {
    stats: [] /* no made-up visitor numbers */,
    reviews: [] /* only real Google reviews, from the admin */,
  },
  featuredTour: [] /* slides come only from the admin */,
  continueTravel: {
    heading: "Hey Guest, Continue your travel plan",
    tours: [] /* cards come only from real packages in the admin */,
  },
  departureCities: {
    cities: [
      { name: "Mumbai", departures: "1184 Departures", startingPrice: "₹30,000", slug: "mumbai" },
      { name: "Pune", departures: "77 Departures", startingPrice: "₹31,000", slug: "pune" },
      { name: "Ahmedabad", departures: "318 Departures", startingPrice: "₹79,000", slug: "ahmedabad" },
      { name: "Hyderabad", departures: "327 Departures", startingPrice: "₹79,000", slug: "hyderabad" },
      { name: "Bangalore", departures: "78 Departures", startingPrice: "₹85,000", slug: "bangalore" },
      { name: "Kolkata", departures: "322 Departures", startingPrice: "₹79,000", slug: "kolkata" },
      { name: "Delhi", departures: "337 Departures", startingPrice: "₹77,000", slug: "delhi" },
      { name: "Indore", departures: "296 Departures", startingPrice: "₹85,000", slug: "indore" },
    ],
  },
  tourInclusions: {
    features: [
      {
        title: "Accommodation",
        description: "Comfortable & convenient hotels carefully selected by our travel team.",
        icon: "Bed",
      },
      {
        title: "Breakfast & dinner",
        description: "Daily breakfast and dinner are included at your hotel. Lunch is not included.",
        icon: "Utensils",
      },
      {
        title: "On-tour transport",
        description: "Air-conditioned rail, sea and road transport as part of your itinerary.",
        icon: "Bus",
      },
      {
        title: "Tour managers",
        description: "Experienced tour managers specializing in India tours.",
        icon: "Users",
      },
      {
        title: "Best value itinerary",
        description: "Carefully researched itineraries designed to maximize your travel experience.",
        icon: "Map",
      },
      {
        title: "To and fro airfare",
        description: "Selected group tours include airfare with convenient joining and leaving options.",
        icon: "Plane",
      },
    ],
  },
  faq: {
    questions: [
      {
        question: "Where can I find information about Honor Tour & Travels tours and products?",
        answer: "You can find comprehensive information about all our tours, packages, and products on our website. Visit our homepage or use our search feature to explore tours by destination, duration, and price range.",
      },
      {
        question: "What type of tours or packages does Honor Tour & Travels offer?",
        answer: "We offer a wide variety of tours including family packages, group tours, honeymoon packages, women's special tours, seniors' tours, and customized holidays. Our destinations span across India.",
      },
      {
        question: "Does Honor Tour & Travels book train tickets?",
        answer: "Yes, we offer integrated travel solutions including train bookings as part of our comprehensive tour packages. Train transportation is included in many of our itineraries for enhanced comfort.",
      },
      {
        question: "Where can I find Honor Tour & Travels offices or sales partners?",
        answer: "Honor Tour & Travels has offices and sales partners across major cities in India. You can locate the nearest office through our website or contact our customer service team for assistance.",
      },
      {
        question: "How many travellers will be there as part of a group tour?",
        answer: "Our group tours typically have 15-30 participants depending on the destination and season. We maintain group sizes that allow for personalized attention while creating a great travel community experience.",
      },
    ],
    categories: [
      "General Enquiries",
      "Food",
      "Visa",
      "Travel Details",
      "Booking & Payment",
      "Flight Booking",
      "Customized Holidays",
      "Cancellation & Refunds",
    ],
  },
};
