import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { payments, PaymentType } from "@/data/payments";
import { Search, CreditCard, ShieldCheck, CheckCircle2, ArrowRight, X, Receipt, Download } from "lucide-react";

export const Route = createFileRoute("/pay")({
  head: () => ({
    meta: [
      { title: "Pay Online & Billing Hub — City of Meridian" },
      { name: "description", content: "Pay property taxes, water bills, parking tickets, and business fees securely online." },
    ],
  }),
  component: PaymentsPage,
});

function PaymentsPage() {
  const [query, setQuery] = useState("");
  const [accountLookup, setAccountLookup] = useState("");
  const [selectedPayment, setSelectedPayment] = useState<PaymentType | null>(null);
  const [step, setStep] = useState<"details" | "method" | "receipt">("details");
  const [amount, setAmount] = useState("145.00");
  const [accountNumber, setAccountNumber] = useState("");
  const [receiptId, setReceiptId] = useState("");

  const filteredPayments = payments.filter((p) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
  });

  const handleStartPayment = (p: PaymentType) => {
    setSelectedPayment(p);
    setStep("details");
    setAccountNumber(accountLookup || "MER-8842-109");
    setAmount("150.00");
  };

  const handleCompletePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const mockId = `REC-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceiptId(mockId);
    setStep("receipt");
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Payments</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Payments & Billing Portal
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Pay municipal taxes, utility bills, parking tickets, and license fees with instant payment confirmation. No registration required.
          </p>

          {/* Quick Account Lookup Bar */}
          <div className="bg-surface p-6 rounded-xl border border-border shadow-sm max-w-3xl">
            <h2 className="text-sm font-bold text-ink uppercase tracking-wider mb-3 flex items-center gap-2">
              <Search className="w-4 h-4 text-accent" /> Quick Invoice & Account Lookup
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Enter Invoice Number, Account No. or Reference (e.g. MER-2026-990)"
                value={accountLookup}
                onChange={(e) => setAccountLookup(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-surface-elevated border border-border rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
              <button
                onClick={() => {
                  if (payments[0]) handleStartPayment(payments[0]);
                }}
                className="px-5 py-2.5 bg-accent text-accent-foreground font-bold rounded-lg hover:opacity-90 transition-opacity text-sm whitespace-nowrap"
              >
                Lookup & Pay Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Payment Types */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-xl font-bold text-ink">All Payment Services ({filteredPayments.length})</h2>
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
            <input
              type="text"
              placeholder="Filter payments..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-surface border border-border rounded-lg text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPayments.map((p) => (
            <div
              key={p.id}
              className="bg-surface border border-border rounded-xl p-6 flex flex-col justify-between hover:border-accent/50 hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{p.icon}</span>
                  <span className="text-xs px-2.5 py-1 bg-surface-elevated border border-border text-ink-muted font-medium rounded-full">
                    {p.department}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-ink mb-2">{p.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-4">{p.description}</p>
                {p.dueDateInfo && (
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mb-4 bg-amber-500/10 p-2.5 rounded-lg">
                    {p.dueDateInfo}
                  </p>
                )}
              </div>

              <button
                onClick={() => handleStartPayment(p)}
                className="w-full mt-2 py-2.5 px-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm flex items-center justify-center gap-2"
              >
                Pay {p.title} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Payment Checkout Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedPayment(null)}
              className="absolute top-4 right-4 text-ink-muted hover:text-ink p-1 rounded-full hover:bg-surface-elevated"
            >
              <X className="w-5 h-5" />
            </button>

            {step === "details" && (
              <form onSubmit={() => setStep("method")} className="space-y-4">
                <div className="flex items-center gap-3 border-b border-border pb-4">
                  <span className="text-3xl">{selectedPayment.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-ink">Pay {selectedPayment.title}</h3>
                    <p className="text-xs text-ink-muted">Step 1 of 2: Invoice Details</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink uppercase mb-1">Account or Reference Number</label>
                  <input
                    type="text"
                    required
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-surface-elevated border border-border rounded-lg text-ink font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink uppercase mb-1">Amount to Pay ($ USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-surface-elevated border border-border rounded-lg text-ink font-bold text-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div className="pt-4 border-t border-border flex justify-end">
                  <button
                    type="submit"
                    className="w-full py-3 bg-accent text-accent-foreground font-bold rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Continue to Payment Method
                  </button>
                </div>
              </form>
            )}

            {step === "method" && (
              <form onSubmit={handleCompletePayment} className="space-y-4">
                <div className="flex items-center gap-3 border-b border-border pb-4">
                  <CreditCard className="w-6 h-6 text-accent" />
                  <div>
                    <h3 className="text-xl font-bold text-ink">Payment Method</h3>
                    <p className="text-xs text-ink-muted">Total: ${amount} USD</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3.5 border border-accent bg-accent/5 rounded-xl cursor-pointer">
                    <span className="flex items-center gap-2 font-medium text-ink text-sm">
                      <CreditCard className="w-4 h-4 text-accent" /> Credit or Debit Card
                    </span>
                    <input type="radio" defaultChecked name="paymethod" />
                  </label>
                  <label className="flex items-center justify-between p-3.5 border border-border rounded-xl cursor-pointer opacity-70">
                    <span className="font-medium text-ink text-sm">Bank Direct Debit (ACH)</span>
                    <input type="radio" name="paymethod" />
                  </label>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-medium text-ink-muted mb-1">Card Number</label>
                    <input
                      type="text"
                      placeholder="4532 •••• •••• 8812"
                      required
                      className="w-full px-3.5 py-2 bg-surface-elevated border border-border rounded-lg text-ink font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-ink-muted mb-1">Expiry</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        required
                        className="w-full px-3.5 py-2 bg-surface-elevated border border-border rounded-lg text-ink font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-ink-muted mb-1">CVC</label>
                      <input
                        type="text"
                        placeholder="123"
                        required
                        className="w-full px-3.5 py-2 bg-surface-elevated border border-border rounded-lg text-ink font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("details")}
                    className="px-4 py-2.5 text-ink-muted hover:text-ink text-sm font-semibold"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" /> Authorise ${amount}
                  </button>
                </div>
              </form>
            )}

            {step === "receipt" && (
              <div className="text-center py-4 space-y-4">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-ink">Payment Successful!</h3>
                <p className="text-sm text-ink-muted">
                  Your payment of <span className="font-bold text-ink">${amount}</span> for {selectedPayment.title} has been processed.
                </p>

                <div className="bg-surface-elevated p-4 rounded-xl border border-border text-left text-xs font-mono space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Receipt Ref:</span>
                    <span className="text-ink font-bold">{receiptId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Account No:</span>
                    <span className="text-ink">{accountNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Date:</span>
                    <span className="text-ink">{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-1.5 font-bold">
                    <span className="text-ink-muted">Total Paid:</span>
                    <span className="text-emerald-500">${amount} USD</span>
                  </div>
                </div>

                <div className="pt-4 flex items-center gap-3">
                  <button
                    onClick={() => setSelectedPayment(null)}
                    className="flex-1 py-2.5 bg-surface-elevated border border-border text-ink font-semibold rounded-lg hover:bg-surface text-sm"
                  >
                    Done
                  </button>
                  <button
                    onClick={() => alert(`Downloading official tax receipt PDF for ${receiptId}...`)}
                    className="flex-1 py-2.5 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 text-sm flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-4 h-4" /> Receipt PDF
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
