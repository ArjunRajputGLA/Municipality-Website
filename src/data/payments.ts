export interface PaymentType {
  id: string;
  slug: string;
  title: string;
  description: string;
  department: string;
  icon: string;
  methods: string[];
  url: string;
  fee?: string;
  dueDateInfo?: string;
}

export const payments: PaymentType[] = [
  {
    id: "pay01", slug: "property-tax",
    title: "Property tax",
    description: "Pay your quarterly property tax instalment online, by bank transfer or at any city payment centre.",
    department: "finance", icon: "🏠",
    methods: ["Online (card)", "Bank transfer", "In person", "By post"],
    url: "/pay/property-tax",
    dueDateInfo: "Instalments due 15 Feb, 15 May, 15 Aug, 15 Nov.",
  },
  {
    id: "pay02", slug: "water-bill",
    title: "Water and sewer bill",
    description: "Pay your monthly water and sewer bill. Set up autopay to never miss a payment.",
    department: "water", icon: "💧",
    methods: ["Online (card)", "Autopay", "Bank transfer", "In person"],
    url: "/pay/water",
    dueDateInfo: "Bills issued on the 1st, due on the 21st of each month.",
  },
  {
    id: "pay03", slug: "parking-ticket",
    title: "Parking ticket",
    description: "Pay a parking fine online using your ticket number. Contest a ticket through the same portal.",
    department: "municipal-court", icon: "🅿️",
    methods: ["Online (card)", "In person"],
    url: "/pay/parking",
    fee: "No surcharge for online payment.",
    dueDateInfo: "Due within 30 days of issue. Late fee of $25 after 30 days.",
  },
  {
    id: "pay04", slug: "business-tax",
    title: "Business tax certificate",
    description: "Renew your annual business tax certificate or pay a new registration fee.",
    department: "finance", icon: "🏢",
    methods: ["Online (card)", "In person"],
    url: "/pay/business-tax",
    dueDateInfo: "Annual renewal due 31 March.",
  },
  {
    id: "pay05", slug: "court-fine",
    title: "Court fine or fee",
    description: "Pay municipal court fines, code violation penalties and court-ordered fees.",
    department: "municipal-court", icon: "⚖️",
    methods: ["Online (card)", "In person"],
    url: "/pay/court",
    fee: "No processing surcharge.",
  },
  {
    id: "pay06", slug: "recreation-fee",
    title: "Recreation programme fee",
    description: "Pay for swimming, sports leagues, after-school programmes and facility hire.",
    department: "parks-recreation", icon: "⚽",
    methods: ["Online (card)", "In person"],
    url: "/pay/recreation",
  },
  {
    id: "pay07", slug: "pet-registration",
    title: "Pet registration",
    description: "Register your dog or cat and pay the annual registration fee. Desexed pets receive a 50% discount.",
    department: "animal-services", icon: "🐕",
    methods: ["Online (card)", "In person"],
    url: "/pay/pet-registration",
    fee: "$30 (desexed) / $60 (undesexed). Seniors $15.",
    dueDateInfo: "Annual renewal due 30 June.",
  },
  {
    id: "pay08", slug: "building-permit",
    title: "Building permit fee",
    description: "Pay the fee for a building, demolition or sign permit application.",
    department: "development-services", icon: "🔨",
    methods: ["Online (card)", "In person"],
    url: "/pay/permits",
  },
  {
    id: "pay09", slug: "stormwater-levy",
    title: "Stormwater levy",
    description: "Annual stormwater management levy for all residential and commercial properties.",
    department: "watershed-protection", icon: "🌧️",
    methods: ["Online (card)", "Bank transfer", "In person"],
    url: "/pay/stormwater",
    fee: "$48 per residential property (FY2026-27).",
    dueDateInfo: "Billed with property tax — same due dates.",
  },
  {
    id: "pay10", slug: "cemetery-fees",
    title: "Cemetery fees",
    description: "Pay interment fees, memorial plaque charges and annual maintenance at Greenhill Memorial Park.",
    department: "parks-recreation", icon: "🕊️",
    methods: ["Online (card)", "In person", "By post"],
    url: "/pay/cemetery",
  },
  {
    id: "pay11", slug: "food-licence",
    title: "Food business licence",
    description: "Pay the annual food business registration fee. Part of the 'Open Faster' single-application workflow.",
    department: "public-health", icon: "🍽️",
    methods: ["Online (card)", "In person"],
    url: "/pay/food-licence",
    fee: "$120 (mobile food) / $250 (fixed premises).",
    dueDateInfo: "Annual renewal due on the anniversary of first registration.",
  },
  {
    id: "pay12", slug: "library-replacement",
    title: "Library replacement fees",
    description: "Pay for lost or damaged library items. Late fines have been abolished.",
    department: "public-library", icon: "📚",
    methods: ["Online (card)", "In person"],
    url: "/pay/library",
    fee: "Replacement cost of the item.",
  },
];
