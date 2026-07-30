export interface PermitApplication {
  id: string;
  referenceNumber: string; // e.g. PLN-2026-0412
  applicantName: string;
  propertyAddress: string;
  ward: number;
  type: "planning" | "building" | "subdivision" | "heritage" | "demolition" | "signage";
  description: string;
  submittedDate: string;
  status: "under-review" | "public-notice" | "approved" | "approved-with-conditions" | "refused" | "withdrawn";
  estimatedDecisionDate: string;
  plannerAssigned: string;
  publicCommentDeadline?: string;
  documents: { title: string; type: string; url: string }[];
}

export const applications: PermitApplication[] = [
  {
    id: "app01",
    referenceNumber: "PLN-2026-0412",
    applicantName: "Sandhill Developments Ltd",
    propertyAddress: "44–52 Sandhill Way",
    ward: 8,
    type: "planning",
    description: "Construction of a 6-storey mixed-use building featuring 48 residential units and 4 ground-floor commercial spaces with underground parking.",
    submittedDate: "2026-06-12",
    status: "public-notice",
    estimatedDecisionDate: "2026-09-15",
    plannerAssigned: "Elena Rostova",
    publicCommentDeadline: "2026-08-28",
    documents: [
      { title: "Architectural Plans & Elevations", type: "PDF", url: "#" },
      { title: "Traffic & Parking Impact Assessment", type: "PDF", url: "#" },
      { title: "Environmental & Acoustic Report", type: "PDF", url: "#" },
    ],
  },
  {
    id: "app02",
    referenceNumber: "BLD-2026-0899",
    applicantName: "Meridian Community Housing Trust",
    propertyAddress: "200 Greenhill Road",
    ward: 12,
    type: "building",
    description: "Building permit application for Phase 1 construction of 3 affordable apartment blocks (84 total units).",
    submittedDate: "2026-07-02",
    status: "under-review",
    estimatedDecisionDate: "2026-08-20",
    plannerAssigned: "Marcus Vance",
    documents: [
      { title: "Structural Engineering Calculations", type: "PDF", url: "#" },
      { title: "Fire Safety & Egress Plan", type: "PDF", url: "#" },
    ],
  },
  {
    id: "app03",
    referenceNumber: "HER-2026-0104",
    applicantName: "Kestrel Hospitality Group",
    propertyAddress: "220 Riverside Drive",
    ward: 10,
    type: "heritage",
    description: "Internal refurbishment and sympathetic restoration of former Post Office façade for convertion to boutique hotel.",
    submittedDate: "2026-05-18",
    status: "approved-with-conditions",
    estimatedDecisionDate: "2026-07-10",
    plannerAssigned: "David Chen",
    documents: [
      { title: "Heritage Impact Statement", type: "PDF", url: "#" },
      { title: "Approved Condition Details", type: "PDF", url: "#" },
    ],
  },
  {
    id: "app04",
    referenceNumber: "SUB-2026-0055",
    applicantName: "Apex Urban Properties",
    propertyAddress: "150 Kestrel Road",
    ward: 4,
    type: "subdivision",
    description: "Subdivision of 1.4 hectare vacant site into 18 residential allotments with new access road.",
    submittedDate: "2026-04-10",
    status: "approved",
    estimatedDecisionDate: "2026-06-30",
    plannerAssigned: "Elena Rostova",
    documents: [
      { title: "Subdivision Plan & Drainage Strategy", type: "PDF", url: "#" },
    ],
  },
  {
    id: "app05",
    referenceNumber: "DEM-2026-0021",
    applicantName: "MerPaint Realisations Ltd",
    propertyAddress: "88 Industrial Way",
    ward: 1,
    type: "demolition",
    description: "Demolition of derelict warehouse structures and site decontamination ahead of future employment zone reuse.",
    submittedDate: "2026-06-01",
    status: "under-review",
    estimatedDecisionDate: "2026-08-10",
    plannerAssigned: "Marcus Vance",
    publicCommentDeadline: "2026-07-10",
    documents: [
      { title: "Demolition Environmental Management Plan", type: "PDF", url: "#" },
      { title: "Hazardous Materials Survey", type: "PDF", url: "#" },
    ],
  },
];
