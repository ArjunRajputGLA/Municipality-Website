export type StatusTone = "normal" | "advisory" | "alert";

export interface StatusCell {
  id: string;
  service: string;
  state: string;
  tone: StatusTone;
  detail: string;
  updated: string;
  changedToday: boolean;
  href: string;
}

/** Deterministic hash so a given date always renders the same board. */
function seed(dateKey: string) {
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    h ^= dateKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (n: number) => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return Math.abs(h) % n;
  };
}

export const dateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function getStatusBoard(date: Date): StatusCell[] {
  const key = dateKey(date);
  const rnd = seed(key);
  const weekend = date.getDay() === 0 || date.getDay() === 6;
  const zone = ["A", "B", "C", "D"][rnd(4)];
  const aqi = 42 + rnd(70);
  const transitDelay = rnd(20);
  const lowPressure = rnd(4) === 0;

  return [
    {
      id: "waste",
      service: "Waste collection",
      state: weekend ? "No service" : "On schedule",
      tone: weekend ? "advisory" : "normal",
      detail: weekend ? "Collections resume Monday" : `Zone ${zone} collected today`,
      updated: "06:00",
      changedToday: weekend,
      href: "/services/waste-collection-schedule",
    },
    {
      id: "parking",
      service: "Parking restrictions",
      state: weekend ? "Suspended" : "In effect",
      tone: weekend ? "normal" : "advisory",
      detail: weekend ? "Free on-street parking today" : "Alternate side, 8am–11am",
      updated: "06:00",
      changedToday: weekend,
      href: "/services/contest-parking-ticket",
    },
    {
      id: "schools",
      service: "Municipal schools",
      state: weekend ? "Closed" : "Open",
      tone: weekend ? "advisory" : "normal",
      detail: weekend ? "Weekend — no classes" : "Normal hours",
      updated: "06:30",
      changedToday: false,
      href: "/services",
    },
    {
      id: "water",
      service: "Water supply",
      state: lowPressure ? "Advisory" : "Normal",
      tone: lowPressure ? "advisory" : "normal",
      detail: lowPressure ? "Low pressure in Wards 4, 7" : "Full pressure citywide",
      updated: "07:15",
      changedToday: lowPressure,
      href: "/departments/water",
    },
    {
      id: "air",
      service: "Air quality",
      state: aqi > 100 ? "Unhealthy" : aqi > 60 ? "Moderate" : "Good",
      tone: aqi > 100 ? "alert" : aqi > 60 ? "advisory" : "normal",
      detail: `AQI ${aqi}`,
      updated: "08:00",
      changedToday: aqi > 100,
      href: "/departments/public-health",
    },
    {
      id: "transit",
      service: "Public transit",
      state: transitDelay > 8 ? "Delays" : "Good service",
      tone: transitDelay > 8 ? "advisory" : "normal",
      detail: transitDelay > 8 ? `Blue Line +${transitDelay} min` : "All lines running normally",
      updated: "08:10",
      changedToday: transitDelay > 8,
      href: "/departments/transportation-public-works",
    },
  ];
}
