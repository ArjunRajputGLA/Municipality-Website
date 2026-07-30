export interface NavColumn {
  heading: string;
  to: string;
  links: { label: string; to: string }[];
}

export interface NavSection {
  label: string;
  to: string;
  columns: NavColumn[];
}

export const navSections: NavSection[] = [
  {
    label: "Services",
    to: "/services",
    columns: [
      {
        heading: "Most used",
        to: "/services",
        links: [
          { label: "Waste collection day", to: "/services/waste-collection-schedule" },
          { label: "Pay property tax", to: "/pay" },
          { label: "Report a pothole", to: "/report" },
          { label: "Building permit", to: "/permits" },
        ],
      },
      {
        heading: "Pay",
        to: "/pay",
        links: [
          { label: "Water and sewer bill", to: "/pay" },
          { label: "Parking ticket", to: "/pay" },
          { label: "Waste collection fee", to: "/pay" },
          { label: "Payment plans", to: "/pay" },
        ],
      },
      {
        heading: "Apply",
        to: "/permits",
        links: [
          { label: "Trade licence", to: "/services/trade-licence" },
          { label: "Short-term rental licence", to: "/services/short-term-rental-licence" },
          { label: "Community hall booking", to: "/services/book-a-community-hall" },
          { label: "City job", to: "/services/apply-for-a-city-job" },
        ],
      },
      {
        heading: "Browse",
        to: "/a-z",
        links: [
          { label: "All 84 services", to: "/services" },
          { label: "A–Z index", to: "/a-z" },
          { label: "Online services only", to: "/services" },
        ],
      },
    ],
  },
  {
    label: "Departments",
    to: "/departments",
    columns: [
      {
        heading: "Utilities",
        to: "/departments",
        links: [
          { label: "Meridian Water", to: "/departments/water" },
          { label: "Meridian Energy", to: "/departments/energy" },
          { label: "Resource Recovery", to: "/departments/resource-recovery" },
          { label: "Watershed Protection", to: "/departments/watershed-protection" },
        ],
      },
      {
        heading: "Safety",
        to: "/departments",
        links: [
          { label: "Meridian Police", to: "/departments/police" },
          { label: "Fire & Rescue", to: "/departments/fire" },
          { label: "Emergency Management", to: "/departments/emergency-management" },
          { label: "Municipal Court", to: "/departments/municipal-court" },
        ],
      },
      {
        heading: "People & places",
        to: "/departments",
        links: [
          { label: "Parks & Recreation", to: "/departments/parks-recreation" },
          { label: "Public Library", to: "/departments/public-library" },
          { label: "Public Health", to: "/departments/public-health" },
          { label: "Housing", to: "/departments/housing" },
        ],
      },
      {
        heading: "All departments",
        to: "/departments",
        links: [{ label: "See all 24 departments", to: "/departments" }],
      },
    ],
  },
  {
    label: "Living in Meridian",
    to: "/services",
    columns: [
      {
        heading: "Housing",
        to: "/departments/housing",
        links: [
          { label: "Help paying rent", to: "/services/rent-help" },
          { label: "Tenant rights", to: "/services" },
          { label: "Home repair grants", to: "/services" },
        ],
      },
      {
        heading: "Utilities & waste",
        to: "/departments/resource-recovery",
        links: [
          { label: "Collection day", to: "/services/waste-collection-schedule" },
          { label: "Bulk waste pickup", to: "/services/bulk-waste-pickup" },
          { label: "Water emergency", to: "/services/report-a-water-emergency" },
        ],
      },
      {
        heading: "Public health",
        to: "/departments/public-health",
        links: [
          { label: "Birth certificate", to: "/services/birth-certificate" },
          { label: "Vaccination clinics", to: "/events" },
          { label: "Food safety concerns", to: "/report" },
        ],
      },
      {
        heading: "Public safety",
        to: "/departments/police",
        links: [
          { label: "Find your precinct", to: "/government/find-my-ward" },
          { label: "Noise complaint", to: "/services/noise-complaint" },
          { label: "Emergency alerts", to: "/services" },
        ],
      },
      {
        heading: "Pets & animals",
        to: "/departments/animal-services",
        links: [
          { label: "Licence your dog", to: "/services/licence-your-dog" },
          { label: "Adopt a pet", to: "/services/adopt-a-pet" },
          { label: "Report a stray", to: "/report" },
        ],
      },
    ],
  },
  {
    label: "Business & permits",
    to: "/permits",
    columns: [
      {
        heading: "Start a business",
        to: "/departments/small-business-support",
        links: [
          { label: "Register a business", to: "/services/register-a-business" },
          { label: "Free advice sessions", to: "/events" },
          { label: "Business grants", to: "/services" },
        ],
      },
      {
        heading: "Permits & inspections",
        to: "/permits",
        links: [
          { label: "What permit do I need?", to: "/permits" },
          { label: "Book an inspection", to: "/permits" },
          { label: "Check an application", to: "/permits" },
        ],
      },
      {
        heading: "Doing business with the City",
        to: "/tenders",
        links: [
          { label: "Current tenders", to: "/tenders" },
          { label: "Supplier registration", to: "/tenders" },
          { label: "Payment terms", to: "/tenders" },
        ],
      },
      {
        heading: "Licences",
        to: "/services",
        links: [
          { label: "Trade licence", to: "/services/trade-licence" },
          { label: "Short-term rental licence", to: "/services/short-term-rental-licence" },
          { label: "Food handling licence", to: "/services" },
        ],
      },
    ],
  },
  {
    label: "Around town",
    to: "/events",
    columns: [
      {
        heading: "What's on",
        to: "/events",
        links: [
          { label: "Events this week", to: "/events" },
          { label: "Markets and festivals", to: "/events" },
          { label: "Council meetings", to: "/government/meetings" },
        ],
      },
      {
        heading: "Parks & recreation",
        to: "/departments/parks-recreation",
        links: [
          { label: "Pools and gyms", to: "/services" },
          { label: "Book a community hall", to: "/services/book-a-community-hall" },
          { label: "Trails and playgrounds", to: "/services" },
        ],
      },
      {
        heading: "Getting around",
        to: "/departments/transportation-public-works",
        links: [
          { label: "Roadworks", to: "/services" },
          { label: "Parking", to: "/pay" },
          { label: "Cycling routes", to: "/services" },
        ],
      },
    ],
  },
  {
    label: "City government",
    to: "/government",
    columns: [
      {
        heading: "Council",
        to: "/government/council",
        links: [
          { label: "Councillors", to: "/government/council" },
          { label: "The mayor's office", to: "/government/council" },
          { label: "How decisions are made", to: "/government" },
        ],
      },
      {
        heading: "Boards & commissions",
        to: "/government",
        links: [
          { label: "Current vacancies", to: "/government" },
          { label: "Apply to serve", to: "/government" },
        ],
      },
      {
        heading: "Find your ward",
        to: "/government/find-my-ward",
        links: [
          { label: "Ward lookup", to: "/government/find-my-ward" },
          { label: "Ward projects", to: "/government/find-my-ward" },
        ],
      },
      {
        heading: "Meetings & minutes",
        to: "/government/meetings",
        links: [
          { label: "Upcoming meetings", to: "/government/meetings" },
          { label: "Agendas and minutes", to: "/government/meetings" },
          { label: "Speak at a meeting", to: "/government/meetings" },
        ],
      },
      {
        heading: "Transparency",
        to: "/transparency",
        links: [
          { label: "Budget", to: "/transparency" },
          { label: "Open data", to: "/transparency" },
          { label: "Public records", to: "/transparency" },
          { label: "Statutory notices", to: "/notices" },
        ],
      },
    ],
  },
  {
    label: "Get involved",
    to: "/government",
    columns: [
      {
        heading: "Have your say",
        to: "/feedback",
        links: [
          { label: "Consultations", to: "/government" },
          { label: "Speak at a council meeting", to: "/government/meetings" },
          { label: "Website feedback", to: "/feedback" },
        ],
      },
      {
        heading: "Work with us",
        to: "/services/apply-for-a-city-job",
        links: [
          { label: "City jobs", to: "/services/apply-for-a-city-job" },
          { label: "Apprenticeships", to: "/services" },
          { label: "Volunteering", to: "/services" },
        ],
      },
      {
        heading: "Neighbourhoods",
        to: "/government/find-my-ward",
        links: [
          { label: "Neighbourhood grants", to: "/services" },
          { label: "Creek clean-up days", to: "/events" },
          { label: "Report a problem", to: "/report" },
        ],
      },
    ],
  },
];

export const topTasks = [
  { label: "Waste collection day", to: "/services/waste-collection-schedule" },
  { label: "Pay property tax", to: "/pay" },
  { label: "Report a pothole", to: "/report" },
  { label: "Check a 311 request", to: "/report/status" },
  { label: "Building permit", to: "/permits" },
  { label: "Find your councillor", to: "/government/find-my-ward" },
  { label: "City jobs", to: "/services/apply-for-a-city-job" },
  { label: "Pay a water bill", to: "/pay" },
];
