export interface Ward {
  number: number;
  name: string;
  councillorName: string;
  councillorPhoto: string;
  phone: string;
  email: string;
  surgeryHours: string;
  population: number;
  boundaryDescription: string;
  wasteCollectionDay: string;
  pollingStation: string;
  policePrecinct: string;
  nearestLibrary: string;
  activeProjects: { title: string; status: string }[];
}

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=70`;

export const wards: Ward[] = [
  {
    number: 1, name: "Harbourside",
    councillorName: "Maria Santos", councillorPhoto: photo("photo-1580489944761-15a19d654956"),
    phone: "(555) 210-1101", email: "ward1@meridian.gov",
    surgeryHours: "1st and 3rd Wednesday, 6–8 pm, Harbourside Community Centre",
    population: 98400, boundaryDescription: "South of the Meridian River to Industrial Way, east of 1st Avenue.",
    wasteCollectionDay: "Monday", pollingStation: "Harbourside Primary School",
    policePrecinct: "South Precinct", nearestLibrary: "Harbour Line Library",
    activeProjects: [
      { title: "Harbour Line Promenade lighting upgrade", status: "In progress" },
      { title: "Foundry Street bike lane", status: "Design phase" },
      { title: "Harbourside playground renewal", status: "Complete" },
    ],
  },
  {
    number: 2, name: "Old Town",
    councillorName: "David Chen", councillorPhoto: photo("photo-1507003211169-0a1dd7228f2d"),
    phone: "(555) 210-1102", email: "ward2@meridian.gov",
    surgeryHours: "2nd and 4th Thursday, 5:30–7:30 pm, Old Town Library",
    population: 104200, boundaryDescription: "Central business district, bounded by the river to the north, 6th Avenue to the west.",
    wasteCollectionDay: "Tuesday", pollingStation: "City Hall Annex",
    policePrecinct: "Central Precinct", nearestLibrary: "Central Library",
    activeProjects: [
      { title: "Heritage streetscape restoration", status: "In progress" },
      { title: "Old Town pedestrian zone trial", status: "Design phase" },
      { title: "14-street road resurfacing", status: "Starting" },
    ],
  },
  {
    number: 3, name: "Ridgeview",
    councillorName: "James Nkosi", councillorPhoto: photo("photo-1500648767791-00dcc994a43e"),
    phone: "(555) 210-1103", email: "ward3@meridian.gov",
    surgeryHours: "Every Saturday, 10 am–12 pm, Ridgeview Community Centre",
    population: 96800, boundaryDescription: "North-east residential area between Kestrel Creek and the city boundary.",
    wasteCollectionDay: "Wednesday", pollingStation: "Ridgeview High School",
    policePrecinct: "North Precinct", nearestLibrary: "Ridgeview Branch Library",
    activeProjects: [
      { title: "Ridgeview Dog Park", status: "Complete" },
      { title: "Kestrel Creek trail bridge repair", status: "In progress" },
      { title: "Ridgeview Drive speed calming", status: "Approved" },
    ],
  },
  {
    number: 4, name: "Kestrel Heights",
    councillorName: "Amira Hassan", councillorPhoto: photo("photo-1544005313-94ddf0286df2"),
    phone: "(555) 210-1104", email: "ward4@meridian.gov",
    surgeryHours: "1st Monday, 6–8 pm, Kestrel Road Health Centre",
    population: 108600, boundaryDescription: "East of Kestrel Road, south of the creek to Ward 9 boundary.",
    wasteCollectionDay: "Thursday", pollingStation: "Kestrel Road Health Centre",
    policePrecinct: "East Precinct", nearestLibrary: "Kestrel Heights Library",
    activeProjects: [
      { title: "Kestrel Road pedestrian crossing improvements", status: "In progress" },
      { title: "Ward 4 community garden", status: "Design phase" },
      { title: "School zone safety cameras", status: "Approved" },
    ],
  },
  {
    number: 5, name: "Oakfield",
    councillorName: "Robert Kowalski", councillorPhoto: photo("photo-1472099645785-5658abf4ff4e"),
    phone: "(555) 210-1105", email: "ward5@meridian.gov",
    surgeryHours: "2nd Wednesday, 5–7 pm, Oakfield Community Hall",
    population: 92100, boundaryDescription: "South-central residential suburb, west of the rail corridor.",
    wasteCollectionDay: "Friday", pollingStation: "Oakfield Primary School",
    policePrecinct: "South Precinct", nearestLibrary: "Oakfield Library",
    activeProjects: [
      { title: "Oakfield playground accessible rebuild", status: "Complete" },
      { title: "Oakfield streetlight replacement", status: "In progress" },
      { title: "Community hall kitchen renovation", status: "Approved" },
    ],
  },
  {
    number: 6, name: "Willowbank",
    councillorName: "Lisa Nguyen", councillorPhoto: photo("photo-1438761681033-6461ffad8d80"),
    phone: "(555) 210-1106", email: "ward6@meridian.gov",
    surgeryHours: "3rd Thursday, 4–6 pm, Willowbank Library",
    population: 101500, boundaryDescription: "South-west suburbs from the rail corridor to the western city boundary.",
    wasteCollectionDay: "Monday", pollingStation: "Willowbank Recreation Centre",
    policePrecinct: "West Precinct", nearestLibrary: "Ward 6 Library",
    activeProjects: [
      { title: "Willowbank Pool refit", status: "Complete" },
      { title: "Willowbank Road bike path", status: "In progress" },
      { title: "Stormwater drain upgrade", status: "Design phase" },
    ],
  },
  {
    number: 7, name: "Alder Park",
    councillorName: "Thomas Park", councillorPhoto: photo("photo-1506794778202-cad84cf45f1d"),
    phone: "(555) 210-1107", email: "ward7@meridian.gov",
    surgeryHours: "1st and 3rd Tuesday, 6–8 pm, Alder Street Community Hall",
    population: 105300, boundaryDescription: "North-west residential area, west of 6th Avenue to the city boundary.",
    wasteCollectionDay: "Tuesday", pollingStation: "Alder Park Senior Centre",
    policePrecinct: "West Precinct", nearestLibrary: "Alder Park Library",
    activeProjects: [
      { title: "Alder Street Community Hall expansion", status: "In progress" },
      { title: "Ward 7 footpath repair programme", status: "Starting" },
      { title: "Community garden plot expansion", status: "Complete" },
    ],
  },
  {
    number: 8, name: "Sandhill",
    councillorName: "Grace Oduya", councillorPhoto: photo("photo-1531746020798-e6953c6e8e04"),
    phone: "(555) 210-1108", email: "ward8@meridian.gov",
    surgeryHours: "2nd Saturday, 9–11 am, Sandhill Way Community Centre",
    population: 112400, boundaryDescription: "Growing eastern suburb along Sandhill Way, newest residential developments.",
    wasteCollectionDay: "Wednesday", pollingStation: "Sandhill Community Centre",
    policePrecinct: "East Precinct", nearestLibrary: "Sandhill Mobile Library (Tuesdays)",
    activeProjects: [
      { title: "Kestrel Creek trail extension study", status: "Public comment" },
      { title: "New primary school construction", status: "In progress" },
      { title: "Sandhill Way transit stop shelters", status: "Approved" },
    ],
  },
  {
    number: 9, name: "Ironbridge",
    councillorName: "Carlos Reyes", councillorPhoto: photo("photo-1519085360753-af0119f7cbe7"),
    phone: "(555) 210-1109", email: "ward9@meridian.gov",
    surgeryHours: "Every other Friday, 3–5 pm, Ironbridge Library",
    population: 99700, boundaryDescription: "Central-east corridor along Ironbridge Road from Harbour Line to Ward 11.",
    wasteCollectionDay: "Thursday", pollingStation: "Ironbridge Community Hall",
    policePrecinct: "East Precinct", nearestLibrary: "Ironbridge Library",
    activeProjects: [
      { title: "Blue Line BRT corridor", status: "Complete" },
      { title: "Ward 9 water main replacement", status: "Starting" },
      { title: "Ironbridge Road streetscape", status: "Design phase" },
    ],
  },
  {
    number: 10, name: "Riverside",
    councillorName: "Priya Kapoor", councillorPhoto: photo("photo-1534528741775-53994a69daeb"),
    phone: "(555) 210-1110", email: "ward10@meridian.gov",
    surgeryHours: "4th Wednesday, 6–8 pm, Riverside Park Pavilion",
    population: 94900, boundaryDescription: "North-central along the Meridian River, includes Riverside Park.",
    wasteCollectionDay: "Friday", pollingStation: "Riverside Park Pavilion",
    policePrecinct: "North Precinct", nearestLibrary: "Riverside Library",
    activeProjects: [
      { title: "Riverside Park bandstand restoration", status: "In progress" },
      { title: "Bike share station installation", status: "Complete" },
      { title: "River bank erosion protection", status: "Design phase" },
    ],
  },
  {
    number: 11, name: "Summit",
    councillorName: "Michael Torres", councillorPhoto: photo("photo-1463453091185-61582044d556"),
    phone: "(555) 210-1111", email: "ward11@meridian.gov",
    surgeryHours: "3rd Monday, 5:30–7:30 pm, Ward 11 Community Hall",
    population: 107200, boundaryDescription: "Eastern terminus of the Blue Line corridor, mixed residential and light industrial.",
    wasteCollectionDay: "Monday", pollingStation: "Summit Heights School",
    policePrecinct: "East Precinct", nearestLibrary: "Summit Library",
    activeProjects: [
      { title: "Ward 11 transit hub upgrade", status: "In progress" },
      { title: "Summit light industrial rezoning study", status: "Public comment" },
      { title: "Community safety camera pilot", status: "Approved" },
    ],
  },
  {
    number: 12, name: "Greenhill",
    councillorName: "Angela Torres", councillorPhoto: photo("photo-1573497019940-1c28c88b4f3e"),
    phone: "(555) 210-1112", email: "ward12@meridian.gov",
    surgeryHours: "2nd and 4th Tuesday, 6–8 pm, Greenhill Library",
    population: 94900, boundaryDescription: "Southern suburbs, includes Greenhill Memorial Park and the southern industrial zone.",
    wasteCollectionDay: "Tuesday", pollingStation: "Greenhill Memorial Hall",
    policePrecinct: "South Precinct", nearestLibrary: "Greenhill Library",
    activeProjects: [
      { title: "Greenhill affordable housing development", status: "In progress" },
      { title: "Southern industrial road repair", status: "Starting" },
      { title: "Greenhill Library expansion", status: "Design phase" },
    ],
  },
];

export const getWard = (number: number) => wards.find((w) => w.number === number);
