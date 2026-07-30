export interface RequestType {
  id: string;
  slug: string;
  title: string;
  category: string;
  department: string;
  icon: string;
  estimatedDays: number;
  description: string;
  fieldsRequired: string[];
}

export interface TrackedRequest {
  id: string;
  referenceNumber: string; // e.g. MER-311-2026-8891
  typeSlug: string;
  title: string;
  address: string;
  ward: number;
  status: "submitted" | "in-progress" | "scheduled" | "resolved" | "rejected";
  submittedAt: string;
  updatedAt: string;
  notes?: string;
  image?: string;
}

export const requestTypes: RequestType[] = [
  {
    id: "rt01", slug: "pothole",
    title: "Report a pothole",
    category: "Roads & Traffic", department: "transportation-public-works",
    icon: "🕳️", estimatedDays: 3,
    description: "Report potholes or road surface damage on city streets. Priority given to arterial roads and bus routes.",
    fieldsRequired: ["Location / Address", "Photo of damage", "Severity / Size"],
  },
  {
    id: "rt02", slug: "streetlight-outage",
    title: "Streetlight outage",
    category: "Roads & Traffic", department: "transportation-public-works",
    icon: "💡", estimatedDays: 4,
    description: "Report dark, flickering, or damaged streetlights.",
    fieldsRequired: ["Location / Pole Number", "Issue type"],
  },
  {
    id: "rt03", slug: "graffiti-removal",
    title: "Graffiti removal",
    category: "Public Cleanliness", department: "parks-recreation",
    icon: "🎨", estimatedDays: 3,
    description: "Report illegal graffiti on public property, bridges, signs, or parks.",
    fieldsRequired: ["Location", "Surface type", "Photo"],
  },
  {
    id: "rt04", slug: "missed-waste-collection",
    title: "Missed waste collection",
    category: "Waste & Recycling", department: "resource-recovery",
    icon: "🗑️", estimatedDays: 1,
    description: "Report a missed household bin, recycling bin, or green waste collection.",
    fieldsRequired: ["Property address", "Bin type missed", "Collection date"],
  },
  {
    id: "rt05", slug: "water-leak",
    title: "Water leak or main break",
    category: "Water & Sewerage", department: "water",
    icon: "💧", estimatedDays: 1,
    description: "Report leaking water meters, burst pipes on public land, or water main issues.",
    fieldsRequired: ["Street address / Landmark", "Severity of leak", "Contact phone"],
  },
  {
    id: "rt06", slug: "illegal-dumping",
    title: "Illegal dumping",
    category: "Waste & Recycling", department: "resource-recovery",
    icon: "⚠️", estimatedDays: 2,
    description: "Report dumped furniture, construction materials, or hazardous waste on public land.",
    fieldsRequired: ["Location", "Description of items dumped", "Photo"],
  },
  {
    id: "rt07", slug: "park-maintenance",
    title: "Park maintenance or broken equipment",
    category: "Parks & Recreation", department: "parks-recreation",
    icon: "🌳", estimatedDays: 5,
    description: "Report broken playground gear, damaged park benches, fallen branches, or overflowing park bins.",
    fieldsRequired: ["Park name", "Location within park", "Photo"],
  },
  {
    id: "rt08", slug: "noise-complaint",
    title: "Noise complaint",
    category: "Public Safety & Bylaws", department: "police",
    icon: "🔊", estimatedDays: 1,
    description: "Report excessive commercial, construction, or residential noise outside permitted hours.",
    fieldsRequired: ["Address of noise source", "Time / Duration", "Noise type"],
  },
];

export const trackedRequests: TrackedRequest[] = [
  {
    id: "tr01",
    referenceNumber: "MER-311-2026-8891",
    typeSlug: "pothole",
    title: "Deep pothole on Ironbridge Road near 4th Ave",
    address: "410 Ironbridge Road",
    ward: 9,
    status: "in-progress",
    submittedAt: "2026-07-28T14:22:00Z",
    updatedAt: "2026-07-29T09:15:00Z",
    notes: "Crews dispatched for temporary cold mix patch. Full resurfacing scheduled with Ward 9 works.",
  },
  {
    id: "tr02",
    referenceNumber: "MER-311-2026-8740",
    typeSlug: "streetlight-outage",
    title: "Three consecutive streetlights out on Alder St",
    address: "185 Alder Street",
    ward: 7,
    status: "scheduled",
    submittedAt: "2026-07-25T20:10:00Z",
    updatedAt: "2026-07-27T11:00:00Z",
    notes: "Electrical contractor scheduled for inspection on 31 July.",
  },
  {
    id: "tr03",
    referenceNumber: "MER-311-2026-8512",
    typeSlug: "missed-waste-collection",
    title: "Missed recycling bin - entire block of Sandhill Way",
    address: "92 Sandhill Way",
    ward: 8,
    status: "resolved",
    submittedAt: "2026-07-22T08:45:00Z",
    updatedAt: "2026-07-22T16:30:00Z",
    notes: "Special recovery truck dispatched. Bins emptied at 15:45.",
  },
  {
    id: "tr04",
    referenceNumber: "MER-311-2026-8201",
    typeSlug: "water-leak",
    title: "Water leaking onto pavement near Central Library",
    address: "1 Central Library Square",
    ward: 2,
    status: "resolved",
    submittedAt: "2026-07-15T09:00:00Z",
    updatedAt: "2026-07-15T13:20:00Z",
    notes: "Turncock isolated leaking stop tap. Seal replaced.",
  },
  {
    id: "tr05",
    referenceNumber: "MER-311-2026-8109",
    typeSlug: "graffiti-removal",
    title: "Graffiti on Riverside Park pavilion west wall",
    address: "Riverside Park Pavilion",
    ward: 10,
    status: "in-progress",
    submittedAt: "2026-07-12T11:30:00Z",
    updatedAt: "2026-07-14T08:00:00Z",
    notes: "Pressure washing team assigned.",
  },
];
