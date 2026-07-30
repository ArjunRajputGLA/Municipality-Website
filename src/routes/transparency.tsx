import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { budgetByYear, currentYearBreakdown, budgetHeadline } from "@/data/budget";
import { datasets, serviceRequests, buildingPermits, parkUsage, waterConsumption } from "@/data/openData";
import { PieChart, Download, Table, FileSpreadsheet, BarChart2 } from "lucide-react";

export const Route = createFileRoute("/transparency")({
  head: () => ({
    meta: [
      { title: "Open Budget & Open Data — City of Meridian" },
      { name: "description", content: "Explore Meridian's $3.24B operating budget, historical spending trends, and 4 open public datasets." },
    ],
  }),
  component: TransparencyPage,
});

function TransparencyPage() {
  const [activeTab, setActiveTab] = useState<"budget" | "opendata">("budget");
  const [selectedDataset, setSelectedDataset] = useState(datasets[0].id);

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Open Government</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Open Budget & Civic Data Portal
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Transparent access to Meridian's official financial records, municipal spending breakdown ({budgetHeadline.totalBudget}), and downloadable open datasets.
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab("budget")}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === "budget" ? "bg-accent text-accent-foreground shadow-md" : "bg-surface border border-border text-ink-muted"
              }`}
            >
              FY2026–27 Operating Budget
            </button>
            <button
              onClick={() => setActiveTab("opendata")}
              className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === "opendata" ? "bg-accent text-accent-foreground shadow-md" : "bg-surface border border-border text-ink-muted"
              }`}
            >
              Open Data Datasets (4)
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {activeTab === "budget" ? (
          <div className="space-y-10">
            {/* Headline Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
                <span className="text-xs font-bold text-ink-muted uppercase tracking-wider block mb-1">Total Operating Budget</span>
                <span className="text-3xl font-extrabold text-ink">{budgetHeadline.totalBudget}</span>
              </div>
              <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
                <span className="text-xs font-bold text-ink-muted uppercase tracking-wider block mb-1">Spending Per Resident</span>
                <span className="text-3xl font-extrabold text-accent">{budgetHeadline.perResident}</span>
              </div>
              <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
                <span className="text-xs font-bold text-ink-muted uppercase tracking-wider block mb-1">Capital Works Infrastructure</span>
                <span className="text-3xl font-extrabold text-emerald-500">{budgetHeadline.capitalProjects}</span>
              </div>
            </div>

            {/* Visual Budget Breakdown Bars */}
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-ink flex items-center gap-2">
                <PieChart className="w-5 h-5 text-accent" /> FY2026–27 Expenditure Breakdown ($ Millions)
              </h2>

              <div className="space-y-4">
                {currentYearBreakdown.map((b, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-sm font-semibold">
                      <span className="text-ink">{b.category}</span>
                      <span className="text-ink font-mono">${b.amount}M</span>
                    </div>
                    <div className="w-full bg-surface-elevated h-3 rounded-full overflow-hidden border border-border">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-500"
                        style={{ width: `${(b.amount / 842) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Historical Budget Table */}
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-ink">Historical Expenditure Trends (FY2021–FY2027)</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-border text-xs uppercase font-bold text-ink-muted">
                      <th className="pb-3">Fiscal Year</th>
                      <th className="pb-3">Public Safety</th>
                      <th className="pb-3">Transport</th>
                      <th className="pb-3">Utilities</th>
                      <th className="pb-3">Parks</th>
                      <th className="pb-3">Health</th>
                      <th className="pb-3">Housing</th>
                      <th className="pb-3 font-bold text-ink">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {budgetByYear.map((yr) => (
                      <tr key={yr.year} className="hover:bg-surface-elevated">
                        <td className="py-3 font-bold text-ink">{yr.year}</td>
                        <td className="py-3 text-ink-muted">${yr.publicSafety}M</td>
                        <td className="py-3 text-ink-muted">${yr.transport}M</td>
                        <td className="py-3 text-ink-muted">${yr.utilities}M</td>
                        <td className="py-3 text-ink-muted">${yr.parks}M</td>
                        <td className="py-3 text-ink-muted">${yr.health}M</td>
                        <td className="py-3 text-ink-muted">${yr.housing}M</td>
                        <td className="py-3 font-bold text-accent">${yr.total}M</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          /* Open Data Section */
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {datasets.map((ds) => (
                <button
                  key={ds.id}
                  onClick={() => setSelectedDataset(ds.id)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selectedDataset === ds.id ? "bg-accent text-accent-foreground border-accent shadow-md" : "bg-surface border-border text-ink"
                  }`}
                >
                  <h3 className="font-bold text-sm mb-1">{ds.title}</h3>
                  <span className="text-xs opacity-80 block">{ds.recordCount} records</span>
                </button>
              ))}
            </div>

            {/* Dataset Table View */}
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <h2 className="text-xl font-bold text-ink">Live Data View</h2>
                <button
                  onClick={() => alert(`Downloading CSV dataset...`)}
                  className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-lg text-xs flex items-center gap-2 hover:opacity-90"
                >
                  <Download className="w-4 h-4" /> Download Raw CSV
                </button>
              </div>

              <div className="overflow-x-auto max-h-96">
                {selectedDataset === "ds01" && (
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase font-bold text-ink-muted">
                        <th className="pb-3">Month</th>
                        <th className="pb-3">Ward</th>
                        <th className="pb-3">Category</th>
                        <th className="pb-3">Requests Count</th>
                        <th className="pb-3">Avg Resolution (Days)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {serviceRequests.slice(0, 15).map((row, i) => (
                        <tr key={i}>
                          <td className="py-2.5 text-ink">{row.month}</td>
                          <td className="py-2.5 text-ink">Ward {row.ward}</td>
                          <td className="py-2.5 text-accent font-semibold">{row.category}</td>
                          <td className="py-2.5 text-ink font-bold">{row.count}</td>
                          <td className="py-2.5 text-ink-muted">{row.avgResolutionDays} days</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {selectedDataset === "ds02" && (
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs uppercase font-bold text-ink-muted">
                        <th className="pb-3">Month</th>
                        <th className="pb-3">Permit Type</th>
                        <th className="pb-3">Permits Issued</th>
                        <th className="pb-3">Median Approval (Days)</th>
                        <th className="pb-3">Total Value ($)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {buildingPermits.slice(0, 15).map((row, i) => (
                        <tr key={i}>
                          <td className="py-2.5 text-ink">{row.month}</td>
                          <td className="py-2.5 text-accent font-semibold">{row.type}</td>
                          <td className="py-2.5 text-ink font-bold">{row.count}</td>
                          <td className="py-2.5 text-ink-muted">{row.medianApprovalDays} days</td>
                          <td className="py-2.5 text-emerald-500 font-bold">${row.totalValue.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
