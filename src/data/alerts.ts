export type AlertSeverity = "info" | "advisory" | "emergency";

export interface CityAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  body: string;
  startsAt: string;
  endsAt: string;
  link: string;
}

export const alerts: CityAlert[] = [
  {
    id: "a01",
    severity: "advisory",
    title: "Heat advisory until Sunday. 14 cooling centres are open late.",
    body: "Temperatures will stay above 38°C until Sunday evening. Cooling centres at libraries and recreation centres are open until 9pm, with free bus travel to any centre.",
    startsAt: "2026-07-29T06:00:00",
    endsAt: "2026-08-02T21:00:00",
    link: "/news/heat-advisory-cooling-centres-open",
  },
  {
    id: "a02",
    severity: "info",
    title: "Property tax instalment two is due 15 August.",
    body: "Pay online, by bank transfer or at any city payment centre. Payment plans are available.",
    startsAt: "2026-07-20T00:00:00",
    endsAt: "2026-08-15T23:59:00",
    link: "/pay",
  },
  {
    id: "a03",
    severity: "emergency",
    title: "Water main break on Ironbridge Road between Foundry Street and Sandhill Way.",
    body: "Crews are on site. Expect no supply in parts of Ward 9 until 10pm and avoid the area.",
    startsAt: "2026-07-30T05:15:00",
    endsAt: "2026-07-30T22:00:00",
    link: "/report/status",
  },
  {
    id: "a04",
    severity: "info",
    title: "Ward 2 road resurfacing begins Monday. Expect overnight lane closures on 14 streets.",
    body: "Most work takes place between 7 pm and 5 am. Daytime closures are possible on cul-de-sacs. Alternate parking will be posted.",
    startsAt: "2026-07-28T00:00:00",
    endsAt: "2026-10-06T23:59:00",
    link: "/news/ward-2-road-resurfacing",
  },
  {
    id: "a05",
    severity: "advisory",
    title: "Summer meals programme running at 62 sites. Free breakfast and lunch for all children under 18.",
    body: "No sign-up, ID or proof of income needed. Find your nearest site at meridian.gov/meals or call 311.",
    startsAt: "2026-06-23T00:00:00",
    endsAt: "2026-08-22T23:59:00",
    link: "/news/free-summer-meals-programme",
  },
];
