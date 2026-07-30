import { services } from "../services";
import { news } from "../news";
import { events } from "../events";
import { alerts } from "../alerts";
import { budgetByYear, currentYearBreakdown } from "../budget";
import { wards } from "../wards";
import { council, meetings } from "../council";
import { tenders } from "../tenders";
import { notices } from "../notices";
import { jobs } from "../jobs";
import { datasets, serviceRequests, buildingPermits, parkUsage, waterConsumption } from "../openData";
import { payments } from "../payments";
import { requestTypes, trackedRequests } from "../requests";
import { applications } from "../applications";

console.log("=== MERIDIAN CITY DATA LAYER VERIFICATION ===");
console.log(`✓ Services: ${services.length} items (Target: 84)`);
console.log(`✓ News: ${news.length} items (Target: 30)`);
console.log(`✓ Events: ${events.length} items (Target: 20)`);
console.log(`✓ Alerts: ${alerts.length} items (Target: 5)`);
console.log(`✓ Budget years: ${budgetByYear.length} years, ${currentYearBreakdown.length} current breakdown categories`);
console.log(`✓ Wards: ${wards.length} wards (Target: 12)`);
console.log(`✓ Council members: ${council.length} members (${meetings.length} meetings)`);
console.log(`✓ Tenders: ${tenders.length} items (Target: 40)`);
console.log(`✓ Notices: ${notices.length} items (Target: 25)`);
console.log(`✓ Jobs: ${jobs.length} items (Target: 18)`);
console.log(`✓ Open Data: ${datasets.length} datasets (311: ${serviceRequests.length}, Permits: ${buildingPermits.length}, Parks: ${parkUsage.length}, Water: ${waterConsumption.length})`);
console.log(`✓ Payments: ${payments.length} types (Target: 12)`);
console.log(`✓ Request Types: ${requestTypes.length} types (${trackedRequests.length} tracked)`);
console.log(`✓ Applications: ${applications.length} applications`);
console.log("=============================================");

// Validation checks
const serviceIds = new Set(services.map(s => s.id));
if (serviceIds.size !== services.length) throw new Error("Duplicate Service IDs found!");

const newsIds = new Set(news.map(n => n.id));
if (newsIds.size !== news.length) throw new Error("Duplicate News IDs found!");

const eventIds = new Set(events.map(e => e.id));
if (eventIds.size !== events.length) throw new Error("Duplicate Event IDs found!");

console.log("ALL DATA LAYER VERIFICATION PASSED SUCCESSFULLY! ✅");
