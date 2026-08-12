import { ArrowRight, Boxes, ClipboardList, Package, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'Customer Management', description: 'Track contacts, business details, statuses, and follow-up notes without losing context.', icon: Users },
  { title: 'Product Catalogue', description: 'Keep SKU, pricing, category, warehouse location, and stock thresholds visible.', icon: Package },
  { title: 'Inventory Control', description: 'Record IN and OUT movement with a clear audit trail for warehouse teams.', icon: Boxes },
  { title: 'Sales Challans', description: 'Create draft challans, review item snapshots, and confirm stock deduction with confidence.', icon: ClipboardList },
];

export default function Landing() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f6f7f9] text-slate-900">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-white/60 bg-white/85 backdrop-blur">
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-7">
          <Link to="/" className="flex items-center gap-3" aria-label="FundsRoom home">
            <div className="grid h-10 w-10 place-items-center rounded-md bg-blue-600 text-sm font-black text-white">F</div>
            <div>
              <p className="font-semibold tracking-tight text-slate-950">FundsRoom</p>
              <p className="text-xs text-slate-500">ERP + CRM workspace</p>
            </div>
          </Link>
          <Link className="btn" to="/login">
            Sign in <ArrowRight size={16} />
          </Link>
        </nav>
      </header>

      <main>
        <section className="relative min-h-[92vh] overflow-hidden bg-white pt-[72px]">
          <div className="absolute inset-x-0 top-[72px] h-80 bg-[radial-gradient(circle_at_15%_20%,_rgba(37,99,235,0.12),_transparent_34%),radial-gradient(circle_at_80%_12%,_rgba(20,184,166,0.12),_transparent_30%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-10 pt-14 sm:px-7 lg:grid-cols-[.9fr_1.1fr] lg:pb-16 lg:pt-20">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase text-blue-600">FundsRoom Operations Portal</p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.08] text-slate-950 sm:text-5xl">Modern ERP + CRM control for everyday business operations.</h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600">Manage customers, product inventory, stock movement, and sales challans in one focused internal workspace built for fast operational decisions.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link className="btn" to="/login">
                  Open workspace <ArrowRight size={17} />
                </Link>
              </div>
            </div>

            <div className="surface p-4 md:hidden">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-950">Workspace snapshot</p>
                  <p className="text-xs text-slate-500">CRM, inventory, challans</p>
                </div>
                <div className="grid h-9 w-9 place-items-center rounded-md bg-blue-600 text-xs font-black text-white">F</div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  ['Customers', Users, 'bg-blue-50 text-blue-700'],
                  ['Stock', Boxes, 'bg-cyan-50 text-cyan-700'],
                  ['Drafts', ClipboardList, 'bg-amber-50 text-amber-700'],
                ].map(([label, Icon, tone]) => (
                  <div key={label as string} className="rounded-md border border-slate-200 bg-white p-3">
                    <div className={`mb-3 grid h-8 w-8 place-items-center rounded-md ${tone as string}`}>
                      <Icon size={16} />
                    </div>
                    <p className="text-xs font-semibold text-slate-700">{label as string}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden rounded-lg border border-slate-200 bg-slate-50 p-3 shadow-xl shadow-slate-200/70 md:block">
              <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
                <div className="flex h-12 items-center justify-between border-b border-slate-200 px-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs font-semibold text-slate-400">Dashboard</span>
                </div>
                <div className="grid min-h-[420px] grid-cols-[76px_1fr]">
                  <div className="border-r border-slate-200 bg-slate-950 p-3">
                    <div className="mb-5 grid h-9 w-9 place-items-center rounded-md bg-blue-600 text-xs font-black text-white">F</div>
                    <div className="space-y-2">
                      {['bg-blue-500', 'bg-slate-700', 'bg-slate-700', 'bg-slate-700'].map((color, index) => (
                        <div key={index} className={`h-9 rounded-md ${color}`} />
                      ))}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="mb-5 flex items-center justify-between">
                      <div>
                        <div className="h-4 w-28 rounded bg-slate-200" />
                        <div className="mt-2 h-7 w-44 rounded bg-slate-900" />
                      </div>
                      <div className="h-10 w-28 rounded-md bg-blue-600" />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {[
                        ['Customers', '124', 'bg-blue-500'],
                        ['Products', '58', 'bg-cyan-500'],
                        ['Drafts', '9', 'bg-amber-500'],
                      ].map(([label, value, tone]) => (
                        <div key={label} className="rounded-md border border-slate-200 bg-white p-4">
                          <div className={`mb-4 h-8 w-8 rounded-md ${tone}`} />
                          <p className="text-xs font-medium text-slate-500">{label}</p>
                          <p className="mt-1 text-2xl font-semibold text-slate-950">{value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_.8fr]">
                      <div className="rounded-md border border-slate-200 bg-white p-4">
                        <div className="mb-4 flex items-end gap-2">
                          {[44, 70, 52, 86, 63, 96, 74].map((height, index) => (
                            <div key={index} className="w-full rounded-t bg-blue-100" style={{ height }}><div className="h-full rounded-t bg-blue-500/80" /></div>
                          ))}
                        </div>
                        <div className="h-3 w-40 rounded bg-slate-200" />
                      </div>
                      <div className="space-y-3 rounded-md border border-slate-200 bg-white p-4">
                        {[1, 2, 3, 4].map((item) => (
                          <div key={item} className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-slate-100" />
                            <div className="flex-1">
                              <div className="h-3 w-3/4 rounded bg-slate-200" />
                              <div className="mt-2 h-2 w-1/2 rounded bg-slate-100" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-[#f6f7f9]">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-7">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase text-blue-600">Core workspace</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Every module is designed around the work your team already does.</h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ title, description, icon: Icon }) => (
                <article key={title} className="surface p-5">
                  <div className="mb-4 grid h-10 w-10 place-items-center rounded-md bg-blue-50 text-blue-700">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-semibold text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-2 text-slate-900">
            <div className="grid h-7 w-7 place-items-center rounded bg-blue-600 text-xs font-black text-white">F</div>
            <span className="font-semibold">FundsRoom</span>
          </div>
          <p>Internal operations portal for growing teams.</p>
        </div>
      </footer>
    </div>
  );
}
