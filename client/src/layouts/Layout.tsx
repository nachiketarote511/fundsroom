import { useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Boxes,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  LogOut,
  Menu,
  Package,
  Search,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../components/Common';

const navSections = [
  {
    label: 'Overview',
    items: [{ label: 'Dashboard', to: '/dashboard', roles: ['ADMIN', 'SALES', 'WAREHOUSE', 'ACCOUNTS'], icon: BarChart3 }],
  },
  {
    label: 'CRM',
    items: [{ label: 'Customers', to: '/customers', roles: ['ADMIN', 'SALES', 'ACCOUNTS'], icon: Users }],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Products', to: '/products', roles: ['ADMIN', 'SALES', 'WAREHOUSE', 'ACCOUNTS'], icon: Package },
      { label: 'Inventory', to: '/inventory', roles: ['ADMIN', 'WAREHOUSE'], icon: Boxes },
      { label: 'Sales Challans', to: '/challans', roles: ['ADMIN', 'SALES', 'ACCOUNTS'], icon: ClipboardList },
    ],
  },
];

const pageMeta: Record<string, { title: string; breadcrumb: string }> = {
  '/dashboard': { title: 'Dashboard', breadcrumb: 'Workspace / Dashboard' },
  '/customers': { title: 'Customers', breadcrumb: 'CRM / Customers' },
  '/customers/new': { title: 'Add customer', breadcrumb: 'CRM / Customers / New' },
  '/products': { title: 'Products', breadcrumb: 'Operations / Products' },
  '/products/new': { title: 'Add product', breadcrumb: 'Operations / Products / New' },
  '/inventory': { title: 'Inventory', breadcrumb: 'Operations / Inventory' },
  '/challans': { title: 'Sales challans', breadcrumb: 'Operations / Sales challans' },
  '/challans/new': { title: 'Create challan', breadcrumb: 'Operations / Sales challans / New' },
};

export default function Layout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const initials = user?.name
    .split(' ')
    .map((name) => name[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const meta = useMemo(() => {
    if (pageMeta[location.pathname]) return pageMeta[location.pathname];
    if (location.pathname.includes('/customers/')) return { title: 'Customer profile', breadcrumb: 'CRM / Customers / Profile' };
    if (location.pathname.includes('/products/')) return { title: 'Edit product', breadcrumb: 'Operations / Products / Edit' };
    if (location.pathname.includes('/challans/')) return { title: 'Challan detail', breadcrumb: 'Operations / Sales challans / Detail' };
    return { title: 'FundsRoom', breadcrumb: 'Workspace' };
  }, [location.pathname]);

  const sidebar = (
    <aside className={cn('flex h-full flex-col border-r border-slate-200 bg-white transition-all duration-200', collapsed ? 'lg:w-[84px]' : 'lg:w-[268px]', 'w-[286px]')}>
      <div className="flex h-[72px] items-center gap-3 border-b border-slate-200 px-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-blue-600 text-sm font-black text-white shadow-sm shadow-blue-900/20">F</div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-950">FundsRoom</p>
            <p className="truncate text-xs text-slate-500">ERP + CRM workspace</p>
          </div>
        )}
        <button aria-label="Close navigation" onClick={() => setOpen(false)} className="ml-auto rounded-md p-2 text-slate-500 hover:bg-slate-100 lg:hidden">
          <X size={19} />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
        {navSections.map((section) => {
          const visible = section.items.filter((item) => item.roles.includes(user!.role));
          if (!visible.length) return null;
          return (
            <div className="mb-5" key={section.label}>
              {!collapsed && <p className="mb-2 px-3 text-[11px] font-bold uppercase text-slate-400">{section.label}</p>}
              <nav className="space-y-1">
                {visible.map(({ label, to, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setOpen(false)}
                    title={collapsed ? label : undefined}
                    className={({ isActive }) =>
                      cn(
                        'flex h-10 items-center gap-3 rounded-md px-3 text-sm font-semibold transition',
                        collapsed && 'justify-center px-0',
                        isActive ? 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-100' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950',
                      )
                    }
                  >
                    <Icon size={18} className="shrink-0" />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </NavLink>
                ))}
              </nav>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-200 p-3">
        <div className={cn('mb-2 flex items-center gap-3 rounded-md bg-slate-50 p-3', collapsed && 'justify-center p-2')}>
          <div aria-label={`${user?.name} avatar`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cyan-100 text-xs font-bold text-cyan-800">
            {initials}
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">{user?.name}</p>
              <p className="truncate text-xs text-slate-500">{user?.role}</p>
            </div>
          )}
        </div>
        <button onClick={logout} title="Sign out" className={cn('btn-ghost w-full justify-start text-rose-600 hover:bg-rose-50 hover:text-rose-700', collapsed && 'justify-center px-0')}>
          <LogOut size={18} />
          {!collapsed && 'Sign out'}
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[#f6f7f9]">
      <div className={cn('fixed inset-y-0 left-0 z-40 hidden lg:block', collapsed ? 'w-[84px]' : 'w-[268px]')}>{sidebar}</div>

      <div className={cn('fixed inset-y-0 left-0 z-50 transform transition-transform lg:hidden', open ? 'translate-x-0' : '-translate-x-full')}>{sidebar}</div>
      {open && <button aria-label="Close navigation" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[1px] lg:hidden" />}

      <main className={cn('min-w-0 transition-all duration-200', collapsed ? 'lg:pl-[84px]' : 'lg:pl-[268px]')}>
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex h-[72px] items-center gap-3 px-4 sm:px-6">
            <button aria-label="Open navigation" className="icon-btn lg:hidden" onClick={() => setOpen(true)}>
              <Menu size={20} />
            </button>
            <button
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="icon-btn hidden lg:inline-grid"
              onClick={() => setCollapsed((value) => !value)}
            >
              {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
            <div className="min-w-0">
              <p className="hidden text-xs font-semibold uppercase text-slate-400 sm:block">{meta.breadcrumb}</p>
              <h1 className="truncate text-base font-semibold text-slate-950 sm:text-lg">{meta.title}</h1>
            </div>
            <div className="ml-auto hidden max-w-sm flex-1 items-center rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400 xl:flex">
              <Search size={16} className="mr-2" />
              Search customers, products, challans
            </div>
            <button aria-label="Notifications" className="icon-btn">
              <Bell size={18} />
            </button>
            <button aria-label="Settings" className="icon-btn">
              <Settings size={18} />
            </button>
          </div>
        </header>
        <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
