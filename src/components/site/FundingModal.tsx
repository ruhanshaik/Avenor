import { useState, type ReactNode } from "react";
import { X, ChevronLeft, ChevronRight, Check } from "lucide-react";

const STEPS = [
  "Founder Contact",
  "Company Info",
  "Financials",
  "Fund Selection",
  "Ecosystem",
  "Portfolio Perks",
  "Review",
];

const FUNDS = [
  "LvlUp Ventures Seed Fund", "First Check Fund", "CPG Fund", "Labs CPG Accelerator",
  "Marketing Edge Accelerator", "Labs", "E-Commerce Fund", "Small Business Fund",
  "CPG Non-Dilutive", "Tech Non-Dilutive", "Real Economy Non-Dilutive", "B2B SaaS Accel Fund",
];

const PERKS = [
  "Notion Data Room", "Deel Global Hiring", "Emergent Vibe Coding",
  "Reddit $100 credits", "TikTok $6K credits",
];

const INDUSTRIES = ["SaaS", "Fintech", "AI/ML", "Consumer", "Marketplace", "Healthtech", "Climate", "Web3", "Hardware", "Edtech", "DevTools", "CPG"];

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground mb-1.5">{label}{required && <span className="text-primary"> *</span>}</span>
      {children}
    </label>
  );
}
const inputCls = "w-full px-3.5 py-2.5 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition";

function YesNo({ name }: { name: string }) {
  return (
    <div className="flex gap-2">
      {["Yes", "No"].map((v) => (
        <label key={v} className="flex-1 cursor-pointer">
          <input type="radio" name={name} className="peer sr-only" />
          <span className="block text-center text-sm py-2 px-3 rounded-md border border-border peer-checked:border-primary peer-checked:bg-accent peer-checked:text-primary transition">{v}</span>
        </label>
      ))}
    </div>
  );
}

export default function FundingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [pitch, setPitch] = useState("");
  const [done, setDone] = useState(false);
  const [industries, setIndustries] = useState<string[]>([]);

  if (!open) return null;

  const toggleIndustry = (i: string) => {
    setIndustries((prev) => prev.includes(i) ? prev.filter(x => x !== i) : prev.length < 4 ? [...prev, i] : prev);
  };

  const submit = () => setDone(true);

  return (
    <div className="fixed inset-0 z-[80] bg-foreground/40 backdrop-blur-sm flex items-stretch md:items-center justify-center md:p-6 animate-fade-up">
      <div className="bg-background w-full md:max-w-3xl md:rounded-2xl shadow-[var(--shadow-lift)] flex flex-col max-h-screen md:max-h-[92vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-bold">Funding Application</h2>
            <p className="text-xs text-muted-foreground">Step {step + 1} of {STEPS.length} — {STEPS[step]}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-2 rounded-md hover:bg-secondary"><X className="h-5 w-5" /></button>
        </div>

        {/* Progress */}
        <div className="px-6 pt-4">
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-500" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {done ? (
            <div className="text-center py-16">
              <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 grid place-items-center mb-4">
                <Check className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Application received</h3>
              <p className="text-muted-foreground mt-2 text-sm max-w-md mx-auto">Thanks for applying to Avenor. Our team will review and reach out within 5 business days.</p>
              <button onClick={onClose} className="mt-6 px-5 py-2.5 rounded-md bg-primary text-primary-foreground">Close</button>
            </div>
          ) : (
            <div key={step} className="animate-fade-up space-y-4">
              {step === 0 && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="First Name" required><input className={inputCls} /></Field>
                    <Field label="Last Name" required><input className={inputCls} /></Field>
                    <Field label="Email" required><input type="email" className={inputCls} /></Field>
                    <Field label="How did you hear about us?"><input className={inputCls} /></Field>
                  </div>
                  <Field label="Do you have a co-founder?"><YesNo name="cofounder" /></Field>
                </>
              )}
              {step === 1 && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Company Name" required><input className={inputCls} /></Field>
                    <Field label="Website"><input className={inputCls} placeholder="https://" /></Field>
                  </div>
                  <Field label={`Industry (select up to 4) — ${industries.length}/4`}>
                    <div className="flex flex-wrap gap-2">
                      {INDUSTRIES.map((i) => (
                        <button key={i} type="button" onClick={() => toggleIndustry(i)} className={`px-3 py-1.5 rounded-full text-xs border transition ${industries.includes(i) ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary"}`}>{i}</button>
                      ))}
                    </div>
                  </Field>
                  <Field label="Region"><input className={inputCls} /></Field>
                  <Field label={`Elevator Pitch (${pitch.length}/300)`} required>
                    <textarea maxLength={300} value={pitch} onChange={(e) => setPitch(e.target.value)} rows={4} className={inputCls} />
                  </Field>
                  <Field label="Business Model"><input className={inputCls} /></Field>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Pitch Deck (PDF)"><input type="file" accept="application/pdf" className={inputCls} /></Field>
                    <Field label="Pitch Deck Link"><input className={inputCls} placeholder="https://" /></Field>
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Fundraising Stage"><select className={inputCls}><option>Pre-seed</option><option>Seed</option><option>Series A</option><option>Series B+</option></select></Field>
                    <Field label="Raise Amount"><input className={inputCls} placeholder="$" /></Field>
                    <Field label="Valuation"><input className={inputCls} placeholder="$" /></Field>
                    <Field label="VC-backed?"><YesNo name="vc" /></Field>
                    <Field label="MRR"><input className={inputCls} /></Field>
                    <Field label="Burn Rate"><input className={inputCls} /></Field>
                    <Field label="Runway (months)"><input type="number" className={inputCls} /></Field>
                    <Field label="Previously Raised"><input className={inputCls} /></Field>
                  </div>
                  <Field label="Cash Reserve">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {["<3mo", "3-6mo", "6-12mo", "12mo+"].map((v) => (
                        <label key={v} className="cursor-pointer">
                          <input type="radio" name="cash" className="peer sr-only" />
                          <span className="block text-center text-sm py-2 rounded-md border border-border peer-checked:border-primary peer-checked:bg-accent peer-checked:text-primary">{v}</span>
                        </label>
                      ))}
                    </div>
                  </Field>
                </>
              )}
              {step === 3 && (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">Select funds you'd like to be considered for.</p>
                  {FUNDS.map((f) => (
                    <div key={f} className="flex items-center justify-between gap-4 p-3 rounded-lg border border-border">
                      <span className="text-sm font-medium">{f}</span>
                      <div className="w-32"><YesNo name={`fund-${f}`} /></div>
                    </div>
                  ))}
                </div>
              )}
              {step === 4 && (
                <div className="space-y-3">
                  {["Power of the Pitch Day", "NYC Networking Event"].map((e) => (
                    <div key={e} className="flex items-center justify-between gap-4 p-3 rounded-lg border border-border">
                      <span className="text-sm font-medium">{e}</span>
                      <div className="w-32"><YesNo name={`event-${e}`} /></div>
                    </div>
                  ))}
                </div>
              )}
              {step === 5 && (
                <div className="space-y-3">
                  {PERKS.map((p) => (
                    <div key={p} className="flex items-center justify-between gap-4 p-3 rounded-lg border border-border">
                      <span className="text-sm font-medium">{p}</span>
                      <div className="w-32"><YesNo name={`perk-${p}`} /></div>
                    </div>
                  ))}
                </div>
              )}
              {step === 6 && (
                <div className="space-y-4">
                  <h3 className="font-bold text-lg">Review & Submit</h3>
                  <p className="text-sm text-muted-foreground">By submitting, you acknowledge our privacy policy and consent to processing of your information for application review.</p>
                  <label className="flex items-start gap-2 text-sm">
                    <input type="checkbox" className="mt-1" />
                    <span>I have read and agree to the privacy policy.</span>
                  </label>
                </div>
              )}
            </div>
          )}
        </div>

        {!done && (
          <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-border bg-surface">
            <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm border border-border disabled:opacity-40">
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
            {step < STEPS.length - 1 ? (
              <button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-md text-sm bg-primary text-primary-foreground">
                Next <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button onClick={submit} className="px-5 py-2 rounded-md text-sm bg-primary text-primary-foreground">Submit Application</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
