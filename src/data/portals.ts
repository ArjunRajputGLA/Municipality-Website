export interface Portal {
  id: string;
  title: string;
  image: string;
  links: { label: string; to: string }[];
}

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

export const portals: Portal[] = [
  {
    id: "p1",
    title: "Schools & childcare",
    image: img("photo-1503676260728-1c00da094a0b"),
    links: [
      { label: "Find a school place", to: "/services" },
      { label: "Childcare subsidies", to: "/services" },
      { label: "School meals", to: "/services" },
      { label: "Term dates", to: "/services" },
    ],
  },
  {
    id: "p2",
    title: "Support & family",
    image: img("photo-1518398046578-8cca57782e17"),
    links: [
      { label: "Help paying rent", to: "/services/rent-help" },
      { label: "Food support", to: "/services" },
      { label: "Older residents", to: "/services" },
      { label: "Disability services", to: "/services" },
    ],
  },
  {
    id: "p3",
    title: "Youth in Meridian",
    image: img("photo-1526976668912-1a811878dd37"),
    links: [
      { label: "Summer jobs", to: "/services" },
      { label: "Youth clubs", to: "/events" },
      { label: "Sports programmes", to: "/services" },
      { label: "Mental health support", to: "/services" },
    ],
  },
  {
    id: "p4",
    title: "Things to do",
    image: img("photo-1533174072545-7a4b6ad7a6c3"),
    links: [
      { label: "What's on this week", to: "/events" },
      { label: "Parks and trails", to: "/services" },
      { label: "Pools and gyms", to: "/services" },
      { label: "Libraries", to: "/departments/public-library" },
    ],
  },
  {
    id: "p5",
    title: "Traffic & streets",
    image: img("photo-1502920917128-1aa500764cbd"),
    links: [
      { label: "Roadworks map", to: "/services" },
      { label: "Report a pothole", to: "/report" },
      { label: "Parking permits", to: "/services" },
      { label: "Street closures", to: "/permits" },
    ],
  },
  {
    id: "p6",
    title: "Building & housing",
    image: img("photo-1487958449943-2429e8be8625"),
    links: [
      { label: "Building permits", to: "/permits" },
      { label: "Book an inspection", to: "/permits" },
      { label: "Tenant rights", to: "/services" },
      { label: "Report a bad landlord", to: "/report" },
    ],
  },
  {
    id: "p7",
    title: "Business & organisations",
    image: img("photo-1497366216548-37526070297c"),
    links: [
      { label: "Register a business", to: "/services/register-a-business" },
      { label: "Trade licences", to: "/services/trade-licence" },
      { label: "Sell to the city", to: "/tenders" },
      { label: "Grants and funding", to: "/services" },
    ],
  },
  {
    id: "p8",
    title: "Council & politics",
    image: img("photo-1555848962-6e79363ec58f"),
    links: [
      { label: "Find your councillor", to: "/government/find-my-ward" },
      { label: "Meetings and minutes", to: "/government/meetings" },
      { label: "The city budget", to: "/transparency" },
      { label: "Statutory notices", to: "/notices" },
    ],
  },
];
