export interface CouncilMember {
  id: string;
  role: "mayor" | "councillor";
  name: string;
  ward?: number;
  photo: string;
  party: string;
  bio: string;
  phone: string;
  email: string;
  termEnds: string;
  committees: string[];
}

export interface CouncilMeeting {
  id: string;
  date: string;
  time: string;
  body: string;
  status: "past" | "upcoming" | "cancelled";
  agendaUrl: string;
  minutesUrl: string;
  videoUrl: string;
  location: string;
}

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=70`;

export const council: CouncilMember[] = [
  {
    id: "cm00", role: "mayor", name: "Mayor Eleanor Lin",
    photo: photo("photo-1573496359142-b8d87734a5a2"),
    party: "Independent", bio: "Mayor Lin has led the City of Meridian since 2022. A former public-interest lawyer, she ran on a platform of infrastructure investment and transparent government. Under her leadership the city has held the property tax rate flat for three consecutive years while increasing spending on roads, housing and parks.",
    phone: "(555) 210-1001", email: "mayor@meridian.gov", termEnds: "2028-01-01",
    committees: ["Executive Committee (Chair)", "Budget Committee"],
  },
  {
    id: "cm01", role: "councillor", name: "Councillor Maria Santos", ward: 1,
    photo: photo("photo-1580489944761-15a19d654956"),
    party: "Independent", bio: "A former maritime engineer, Councillor Santos has represented Harbourside since 2020. She chairs the Infrastructure Committee and led the campaign for the Blue Line bus corridor.",
    phone: "(555) 210-1101", email: "ward1@meridian.gov", termEnds: "2028-01-01",
    committees: ["Infrastructure Committee (Chair)", "Budget Committee"],
  },
  {
    id: "cm02", role: "councillor", name: "Councillor David Chen", ward: 2,
    photo: photo("photo-1507003211169-0a1dd7228f2d"),
    party: "Independent", bio: "A heritage architect by training, Councillor Chen has served Old Town since 2018. He championed the Heritage Conservation Zone and the Old Town pedestrian zone trial.",
    phone: "(555) 210-1102", email: "ward2@meridian.gov", termEnds: "2026-01-01",
    committees: ["Planning Committee", "Heritage Advisory Panel"],
  },
  {
    id: "cm03", role: "councillor", name: "Councillor James Nkosi", ward: 3,
    photo: photo("photo-1500648767791-00dcc994a43e"),
    party: "Independent", bio: "Councillor Nkosi is a community organiser who has represented Ridgeview since 2022. He focuses on parks, youth programmes and neighbourhood safety.",
    phone: "(555) 210-1103", email: "ward3@meridian.gov", termEnds: "2028-01-01",
    committees: ["Parks & Community Committee", "Public Safety Committee"],
  },
  {
    id: "cm04", role: "councillor", name: "Councillor Amira Hassan", ward: 4,
    photo: photo("photo-1544005313-94ddf0286df2"),
    party: "Independent", bio: "A public health nurse, Councillor Hassan has represented Kestrel Heights since 2020. She led the free vaccination clinic programme and advocates for pedestrian safety near schools.",
    phone: "(555) 210-1104", email: "ward4@meridian.gov", termEnds: "2028-01-01",
    committees: ["Health Committee (Chair)", "Public Safety Committee"],
  },
  {
    id: "cm05", role: "councillor", name: "Councillor Robert Kowalski", ward: 5,
    photo: photo("photo-1472099645785-5658abf4ff4e"),
    party: "Independent", bio: "A retired schoolteacher, Councillor Kowalski has served Oakfield since 2016. He is the longest-serving member of the current council and chairs the Education Liaison.",
    phone: "(555) 210-1105", email: "ward5@meridian.gov", termEnds: "2028-01-01",
    committees: ["Education Liaison (Chair)", "Budget Committee"],
  },
  {
    id: "cm06", role: "councillor", name: "Councillor Lisa Nguyen", ward: 6,
    photo: photo("photo-1438761681033-6461ffad8d80"),
    party: "Independent", bio: "Councillor Nguyen is a small business owner who has represented Willowbank since 2022. She pushed for the Willowbank Pool refit and supports cycling infrastructure.",
    phone: "(555) 210-1106", email: "ward6@meridian.gov", termEnds: "2028-01-01",
    committees: ["Small Business Committee", "Infrastructure Committee"],
  },
  {
    id: "cm07", role: "councillor", name: "Councillor Thomas Park", ward: 7,
    photo: photo("photo-1506794778202-cad84cf45f1d"),
    party: "Independent", bio: "An environmental scientist, Councillor Park has represented Alder Park since 2020. He is the council's lead on climate policy and watershed protection.",
    phone: "(555) 210-1107", email: "ward7@meridian.gov", termEnds: "2028-01-01",
    committees: ["Environment Committee (Chair)", "Budget Committee"],
  },
  {
    id: "cm08", role: "councillor", name: "Councillor Grace Oduya", ward: 8,
    photo: photo("photo-1531746020798-e6953c6e8e04"),
    party: "Independent", bio: "Councillor Oduya is a housing policy researcher who joined the council in 2024. She represents Sandhill, the city's fastest-growing ward, and chairs the Housing Committee.",
    phone: "(555) 210-1108", email: "ward8@meridian.gov", termEnds: "2028-01-01",
    committees: ["Housing Committee (Chair)", "Planning Committee"],
  },
  {
    id: "cm09", role: "councillor", name: "Councillor Carlos Reyes", ward: 9,
    photo: photo("photo-1519085360753-af0119f7cbe7"),
    party: "Independent", bio: "A transit planner by profession, Councillor Reyes has represented Ironbridge since 2018. He championed the Blue Line BRT corridor and is pushing for a second corridor on Kestrel Road.",
    phone: "(555) 210-1109", email: "ward9@meridian.gov", termEnds: "2026-01-01",
    committees: ["Infrastructure Committee", "Transport Subcommittee (Chair)"],
  },
  {
    id: "cm10", role: "councillor", name: "Councillor Priya Kapoor", ward: 10,
    photo: photo("photo-1534528741775-53994a69daeb"),
    party: "Independent", bio: "Councillor Kapoor is a former small business director for the city. She has represented Riverside since 2022 and focuses on economic development and river precinct amenity.",
    phone: "(555) 210-1110", email: "ward10@meridian.gov", termEnds: "2028-01-01",
    committees: ["Small Business Committee (Chair)", "Parks & Community Committee"],
  },
  {
    id: "cm11", role: "councillor", name: "Councillor Michael Torres", ward: 11,
    photo: photo("photo-1463453091185-61582044d556"),
    party: "Independent", bio: "A veteran and former firefighter, Councillor Torres has served Summit since 2020. He chairs the Public Safety Committee and advocates for veteran services.",
    phone: "(555) 210-1111", email: "ward11@meridian.gov", termEnds: "2028-01-01",
    committees: ["Public Safety Committee (Chair)", "Infrastructure Committee"],
  },
  {
    id: "cm12", role: "councillor", name: "Councillor Angela Torres", ward: 12,
    photo: photo("photo-1573497019940-1c28c88b4f3e"),
    party: "Independent", bio: "Councillor Torres (no relation to Ward 11) is a social worker who has represented Greenhill since 2024. She focuses on affordable housing and access to social services.",
    phone: "(555) 210-1112", email: "ward12@meridian.gov", termEnds: "2028-01-01",
    committees: ["Housing Committee", "Health Committee"],
  },
];

export const meetings: CouncilMeeting[] = [
  { id: "m01", date: "2026-04-14", time: "18:00", body: "Full Council", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Council Chamber, City Hall" },
  { id: "m02", date: "2026-04-28", time: "18:00", body: "Full Council", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Council Chamber, City Hall" },
  { id: "m03", date: "2026-05-12", time: "18:00", body: "Full Council", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Council Chamber, City Hall" },
  { id: "m04", date: "2026-05-19", time: "14:00", body: "Budget Committee", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Committee Room A, City Hall" },
  { id: "m05", date: "2026-05-26", time: "18:00", body: "Full Council", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Council Chamber, City Hall" },
  { id: "m06", date: "2026-06-09", time: "18:00", body: "Full Council", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Council Chamber, City Hall" },
  { id: "m07", date: "2026-06-16", time: "14:00", body: "Infrastructure Committee", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Committee Room A, City Hall" },
  { id: "m08", date: "2026-06-23", time: "18:00", body: "Full Council", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Council Chamber, City Hall" },
  { id: "m09", date: "2026-07-07", time: "18:00", body: "Full Council", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Council Chamber, City Hall" },
  { id: "m10", date: "2026-07-14", time: "14:00", body: "Planning Committee", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "", location: "Committee Room B, City Hall" },
  { id: "m11", date: "2026-07-21", time: "18:00", body: "Full Council", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Council Chamber, City Hall" },
  { id: "m12", date: "2026-07-28", time: "18:00", body: "Full Council — Budget adoption", status: "past", agendaUrl: "/government/meetings", minutesUrl: "/government/meetings", videoUrl: "/government/meetings", location: "Council Chamber, City Hall" },
  { id: "m13", date: "2026-08-04", time: "18:00", body: "Full Council", status: "upcoming", agendaUrl: "/government/meetings", minutesUrl: "", videoUrl: "", location: "Council Chamber, City Hall" },
  { id: "m14", date: "2026-08-11", time: "14:00", body: "Public Safety Committee", status: "upcoming", agendaUrl: "/government/meetings", minutesUrl: "", videoUrl: "", location: "Committee Room A, City Hall" },
  { id: "m15", date: "2026-08-18", time: "18:00", body: "Full Council", status: "upcoming", agendaUrl: "", minutesUrl: "", videoUrl: "", location: "Council Chamber, City Hall" },
  { id: "m16", date: "2026-09-01", time: "18:00", body: "Full Council", status: "upcoming", agendaUrl: "", minutesUrl: "", videoUrl: "", location: "Council Chamber, City Hall" },
  { id: "m17", date: "2026-09-08", time: "14:00", body: "Housing Committee", status: "upcoming", agendaUrl: "", minutesUrl: "", videoUrl: "", location: "Committee Room B, City Hall" },
  { id: "m18", date: "2026-09-15", time: "18:00", body: "Full Council", status: "cancelled", agendaUrl: "", minutesUrl: "", videoUrl: "", location: "Council Chamber, City Hall" },
];

export const getMayor = () => council.find((m) => m.role === "mayor")!;
export const getCouncillors = () => council.filter((m) => m.role === "councillor");
export const getCouncilMemberByWard = (ward: number) => council.find((m) => m.ward === ward);
