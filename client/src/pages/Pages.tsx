// @ts-nocheck
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Edit3,
  Eye,
  FileText,
  Package,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react';
import api from '../services/api';
import type { Customer, Product } from '../types';
import {
  Badge,
  Empty,
  Error,
  FormActions,
  InfoTile,
  Loading,
  MetricCard,
  MiniBarList,
  Panel,
  SearchEmpty,
  SearchField,
  SectionTitle,
  cn,
  formatDate,
  money,
} from '../components/Common';
import { useAuth } from '../context/AuthContext';

const allowed = (roles: string[], role?: string) => !!role && roles.includes(role);
const today = new Date().toISOString().slice(0, 10);

function ActionLink({ to, roles, children, className }: { to: string; roles: string[]; children: React.ReactNode; className?: string }) {
  const { user } = useAuth();
  if (!allowed(roles, user?.role)) return null;
  return (
    <Link className={cn('btn', className)} to={to}>
      {children}
    </Link>
  );
}

function Toolbar({ children }: { children: React.ReactNode }) {
  return <div className="mb-5 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center">{children}</div>;
}

function TableActions({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center justify-end gap-1.5">{children}</div>;
}

function IconAction({ label, to, onClick, children, danger = false, disabled = false }: { label: string; to?: string; onClick?: () => void; children: React.ReactNode; danger?: boolean; disabled?: boolean }) {
  const cls = cn('inline-grid h-8 w-8 place-items-center rounded-md transition', danger ? 'text-rose-600 hover:bg-rose-50' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900', disabled && 'pointer-events-none opacity-40');
  if (to) {
    return (
      <Link aria-label={label} title={label} to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button aria-label={label} title={label} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}

function StatusDot({ tone = 'emerald' }: { tone?: 'emerald' | 'amber' | 'rose' | 'blue' }) {
  const colors = {
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
    blue: 'bg-blue-500',
  };
  return <span className={cn('h-2 w-2 rounded-full', colors[tone])} />;
}

export function Dashboard() {
  const [data, setData] = useState<Record<string, any>>();
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    api
      .get('/dashboard')
      .then((response) => setData(response.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load dashboard metrics.'));
  }, []);

  const challans = Number(data?.challans || 0);
  const confirmed = Number(data?.confirmed || 0);
  const drafts = Number(data?.drafts || 0);
  const lowStock = Number(data?.low_stock || 0);
  const products = Number(data?.products || 0);
  const confirmationRate = challans ? Math.round((confirmed / challans) * 100) : 0;
  const stockRisk = products ? Math.round((lowStock / products) * 100) : 0;

  if (error) return <Error message={error} />;

  return (
    <>
      <SectionTitle
        eyebrow="Executive overview"
        title="Dashboard"
        description="Operational health across CRM records, product availability, stock risk, and sales challan flow."
        action={
          <div className="flex flex-wrap gap-2">
            <ActionLink to="/customers/new" roles={['ADMIN', 'SALES']} className="btn-secondary">
              <Plus size={17} /> Customer
            </ActionLink>
            <ActionLink to="/challans/new" roles={['ADMIN', 'SALES']}>
              <Plus size={17} /> Challan
            </ActionLink>
          </div>
        }
      />

      {!data ? (
        <Loading label="Building your operations snapshot..." />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Customers" value={data.customers ?? 0} icon={Users} tone="blue" detail="Total CRM records" trend="up" />
            <MetricCard label="Products" value={data.products ?? 0} icon={Package} tone="cyan" detail={`${stockRisk}% currently low stock`} trend={stockRisk ? 'down' : 'up'} />
            <MetricCard label="Low stock" value={data.low_stock ?? 0} icon={AlertTriangle} tone={lowStock ? 'amber' : 'emerald'} detail={lowStock ? 'Needs warehouse attention' : 'No immediate stock risk'} />
            <MetricCard label="Challans" value={data.challans ?? 0} icon={ClipboardList} tone="violet" detail={`${confirmationRate}% confirmation rate`} trend="up" />
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_.9fr]">
            <Panel title="Sales document pipeline" description="Real-time challan status from the backend dashboard endpoint.">
              <MiniBarList
                items={[
                  { label: 'Confirmed challans', value: confirmed, tone: 'bg-emerald-500' },
                  { label: 'Draft challans', value: drafts, tone: 'bg-blue-500' },
                  { label: 'Low-stock products', value: lowStock, tone: 'bg-amber-500' },
                ]}
              />
            </Panel>
            <Panel title="Workspace readiness" description="Signals your team can act on today.">
              <div className="grid gap-3 p-5 sm:grid-cols-3 xl:grid-cols-1">
                <div className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <StatusDot tone={lowStock ? 'amber' : 'emerald'} />
                    <span className="text-sm font-semibold text-slate-800">Stock attention</span>
                  </div>
                  <span className="text-sm text-slate-500">{lowStock ? `${lowStock} items` : 'Clear'}</span>
                </div>
                <div className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <StatusDot tone={drafts ? 'blue' : 'emerald'} />
                    <span className="text-sm font-semibold text-slate-800">Draft review</span>
                  </div>
                  <span className="text-sm text-slate-500">{drafts} waiting</span>
                </div>
                <div className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <StatusDot tone="emerald" />
                    <span className="text-sm font-semibold text-slate-800">Signed in as</span>
                  </div>
                  <span className="text-sm text-slate-500">{user?.role}</span>
                </div>
              </div>
            </Panel>
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <Panel title="Recent challans" description="Latest sales documents created by your team.">
              {data.recent?.length ? (
                <div className="divide-y divide-slate-100">
                  {data.recent.map((item: any) => (
                    <Link to={`/challans/${item.id}`} className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50" key={item.id}>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">{item.challan_number}</p>
                        <p className="mt-1 truncate text-sm text-slate-500">{item.customer_name} / {formatDate(item.created_at)}</p>
                      </div>
                      <Badge value={item.status} />
                    </Link>
                  ))}
                </div>
              ) : (
                <Empty label="No recent challans yet" detail="Create your first sales challan to see activity here." action={<ActionLink to="/challans/new" roles={['ADMIN', 'SALES']}><Plus size={17} /> Create challan</ActionLink>} />
              )}
            </Panel>

            <Panel title="Low-stock products" description="Items at or below their minimum stock level.">
              {data.low_stock_products?.length ? (
                <div className="divide-y divide-slate-100">
                  {data.low_stock_products.map((product: any) => (
                    <Link to={`/products/${product.id}/edit`} className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50" key={product.id}>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">{product.name}</p>
                        <p className="mt-1 truncate font-mono text-xs text-slate-500">{product.sku} / Minimum {product.minimum_stock}</p>
                      </div>
                      <div className="text-right">
                        <Badge value="LOW STOCK" />
                        <p className="mt-1 text-xs font-semibold text-rose-600">{product.current_stock} left</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <Empty label="All stock levels look healthy" detail="Products needing attention will appear here automatically." />
              )}
            </Panel>
          </div>
        </>
      )}
    </>
  );
}

export function Customers() {
  const [rows, setRows] = useState<Customer[]>([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const load = (page = pagination.page) => {
    setLoading(true);
    setError('');
    api
      .get('/customers', { params: { search: query, status, customer_type: type, page, limit: pagination.limit } })
      .then((response) => {
        setRows(response.data.data.items);
        setPagination(response.data.data.pagination);
      })
      .catch((err) => setError(err.response?.data?.message || 'Could not load customers.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load(1);
  }, []);

  const sorted = useMemo(() => {
    const copy = [...rows];
    if (sort === 'name') copy.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'status') copy.sort((a, b) => a.status.localeCompare(b.status));
    return copy;
  }, [rows, sort]);

  const totalPages = Math.max(1, Math.ceil((pagination.total || 0) / pagination.limit));
  const filtered = Boolean(query || status || type);

  const remove = async (customer: Customer) => {
    if (!confirm(`Delete ${customer.name}? This will also remove their follow-up history.`)) return;
    try {
      await api.delete(`/customers/${customer.id}`);
      load(pagination.page);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete customer.');
    }
  };

  return (
    <>
      <SectionTitle
        eyebrow="CRM"
        title="Customers"
        description="Manage relationship records, account details, customer status, and follow-up context."
        action={
          <ActionLink to="new" roles={['ADMIN', 'SALES']}>
            <Plus size={17} /> Add customer
          </ActionLink>
        }
      />

      <Toolbar>
        <SearchField value={query} onChange={setQuery} placeholder="Search by name, mobile, or business" onSubmit={() => load(1)} />
        <select className="sm:w-44" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">All statuses</option>
          <option value="LEAD">Lead</option>
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
        </select>
        <select className="sm:w-48" value={type} onChange={(event) => setType(event.target.value)}>
          <option value="">All customer types</option>
          <option value="RETAIL">Retail</option>
          <option value="WHOLESALE">Wholesale</option>
          <option value="DISTRIBUTOR">Distributor</option>
        </select>
        <select className="sm:w-40" value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="newest">Newest</option>
          <option value="name">Name</option>
          <option value="status">Status</option>
        </select>
        <button className="btn-secondary sm:w-auto" onClick={() => load(1)}>
          <RefreshCw size={16} /> Apply
        </button>
      </Toolbar>

      {error && <div className="mb-4"><Error message={error} /></div>}
      <div className="table-wrap">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-950">Customer directory</h2>
            <p className="mt-1 text-sm text-slate-500">{pagination.total} total records</p>
          </div>
        </div>
        {loading ? (
          <Loading />
        ) : (
          <>
            <div className="table-scroller">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Business</th>
                    <th>Contact</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Next follow-up</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((customer) => (
                    <tr key={customer.id}>
                      <td>
                        <p className="font-semibold text-slate-900">{customer.name}</p>
                        <p className="text-xs text-slate-500">{customer.email || 'No email added'}</p>
                      </td>
                      <td>{customer.business_name || '-'}</td>
                      <td>{customer.mobile}</td>
                      <td><Badge value={customer.customer_type} /></td>
                      <td><Badge value={customer.status} /></td>
                      <td>{formatDate(customer.follow_up_date)}</td>
                      <td>
                        <TableActions>
                          <IconAction label="View customer" to={`${customer.id}`}><Eye size={16} /></IconAction>
                          {allowed(['ADMIN', 'SALES'], user?.role) && <IconAction label="Edit customer" to={`${customer.id}/edit`}><Edit3 size={16} /></IconAction>}
                          {allowed(['ADMIN'], user?.role) && <IconAction label="Delete customer" onClick={() => remove(customer)} danger><Trash2 size={16} /></IconAction>}
                        </TableActions>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!sorted.length && (filtered ? <SearchEmpty /> : <Empty label="No customers yet" detail="Add your first customer to start building the CRM." />)}
            <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <span>Page {pagination.page} of {totalPages}</span>
              <div className="flex gap-2">
                <button className="btn-secondary" disabled={pagination.page <= 1} onClick={() => load(pagination.page - 1)}>Previous</button>
                <button className="btn-secondary" disabled={pagination.page >= totalPages} onClick={() => load(pagination.page + 1)}>Next</button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

const customerDefaults = { name: '', mobile: '', email: '', business_name: '', gst_number: '', customer_type: 'RETAIL', address: '', status: 'LEAD', follow_up_date: '', notes: '' };

export function CustomerForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState<any>(customerDefaults);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    if (!id) return;
    api
      .get(`/customers/${id}`)
      .then((response) => setForm({ ...response.data.data, follow_up_date: response.data.data.follow_up_date?.slice(0, 10) || '' }))
      .catch((err) => setError(err.response?.data?.message || 'Could not load customer.'))
      .finally(() => setLoading(false));
  }, [id]);

  const update = (key: string, value: string) => setForm({ ...form, [key]: value });
  const field = (key: string, label: string, type = 'text', required = false, placeholder = '') => (
    <label>
      <span className="form-label">{label}{required && <b className="text-rose-500"> *</b>}</span>
      <input required={required} value={form[key] || ''} type={type} placeholder={placeholder} onChange={(event) => update(key, event.target.value)} />
    </label>
  );

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await (id ? api.put(`/customers/${id}`, form) : api.post('/customers', form));
      navigate('/customers');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save customer.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading label="Loading customer details..." />;

  return (
    <>
      <SectionTitle eyebrow="CRM" title={id ? 'Edit customer' : 'Add customer'} description="Keep contact, business, and relationship details accurate for the full team." />
      <form className="space-y-6" onSubmit={save}>
        {error && <Error message={error} />}
        <section className="surface p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-slate-950">Contact details</h2>
            <p className="mt-1 text-sm text-slate-500">Primary fields used across CRM and sales challan workflows.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {field('name', 'Customer name', 'text', true, 'e.g. Rohan Shah')}
            {field('mobile', 'Mobile number', 'tel', true, '+91 98765 43210')}
            {field('email', 'Email address', 'email', false, 'name@company.com')}
            {field('business_name', 'Business name', 'text', false, 'Company or shop name')}
          </div>
        </section>
        <section className="surface p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-slate-950">Account profile</h2>
            <p className="mt-1 text-sm text-slate-500">Classification, status, tax, and follow-up information.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {field('gst_number', 'GST number', 'text', false, 'GSTIN if available')}
            {field('follow_up_date', 'Next follow-up', 'date')}
            <label>
              <span className="form-label">Customer type</span>
              <select value={form.customer_type} onChange={(event) => update('customer_type', event.target.value)}>
                <option value="RETAIL">Retail</option>
                <option value="WHOLESALE">Wholesale</option>
                <option value="DISTRIBUTOR">Distributor</option>
              </select>
            </label>
            <label>
              <span className="form-label">Status</span>
              <select value={form.status} onChange={(event) => update('status', event.target.value)}>
                <option value="LEAD">Lead</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </label>
            <label className="md:col-span-2">
              <span className="form-label">Address</span>
              <textarea value={form.address || ''} placeholder="Billing or business address" onChange={(event) => update('address', event.target.value)} />
            </label>
            <label className="md:col-span-2">
              <span className="form-label">Notes</span>
              <textarea value={form.notes || ''} placeholder="Commercial terms, context, preferences, or next steps" onChange={(event) => update('notes', event.target.value)} />
            </label>
          </div>
          <FormActions saving={saving} submitLabel="Save customer" onCancel={() => navigate('/customers')} />
        </section>
      </form>
    </>
  );
}

export function CustomerDetail() {
  const { id } = useParams();
  const [customer, setCustomer] = useState<any>();
  const [followups, setFollowups] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [note, setNote] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const { user } = useAuth();

  const load = () => {
    setError('');
    Promise.all([api.get(`/customers/${id}`), api.get(`/customers/${id}/followups`)])
      .then(([customerResponse, followupResponse]) => {
        setCustomer(customerResponse.data.data);
        setFollowups(followupResponse.data.data);
      })
      .catch((err) => setError(err.response?.data?.message || 'Could not load customer profile.'));
  };

  useEffect(load, [id]);

  const closeForm = () => {
    setShowForm(false);
    setNote('');
    setFollowUpDate('');
    setError('');
  };

  const add = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!note.trim()) {
      setError('Please add a follow-up note.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await api.post(`/customers/${id}/followups`, { note: note.trim(), follow_up_date: followUpDate });
      closeForm();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save follow-up.');
    } finally {
      setSaving(false);
    }
  };

  if (error && !customer) return <Error message={error} />;
  if (!customer) return <Loading label="Loading customer profile..." />;

  return (
    <>
      <SectionTitle
        eyebrow="Customer profile"
        title={customer.name}
        description={customer.business_name || 'Customer relationship record'}
        action={
          <ActionLink to="edit" roles={['ADMIN', 'SALES']} className="btn-secondary">
            <Edit3 size={17} /> Edit customer
          </ActionLink>
        }
      />

      {error && <div className="mb-4"><Error message={error} /></div>}

      <div className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
        <section className="surface p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <div>
              <p className="text-sm font-medium text-slate-500">Relationship status</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge value={customer.status} />
                <Badge value={customer.customer_type} />
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs font-bold uppercase text-slate-400">Next follow-up</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{formatDate(customer.follow_up_date)}</p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <InfoTile label="Mobile" value={customer.mobile} />
            <InfoTile label="Email" value={customer.email || 'Not provided'} />
            <InfoTile label="Business" value={customer.business_name || 'Not provided'} />
            <InfoTile label="GST number" value={customer.gst_number || 'Not provided'} />
            <InfoTile label="Address" value={customer.address || 'Not provided'} />
            <InfoTile label="Record status" value={<Badge value={customer.status} />} />
          </div>
          {customer.notes && (
            <div className="mt-5 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              <b className="block text-slate-800">Notes</b>
              <p className="mt-1">{customer.notes}</p>
            </div>
          )}
        </section>

        <Panel
          title="Follow-up history"
          description="Conversation notes and next actions for this account."
          action={allowed(['ADMIN', 'SALES'], user?.role) && <button className="btn-secondary" onClick={() => setShowForm(true)}><Plus size={16} /> Add</button>}
        >
          {showForm && (
            <form onSubmit={add} className="border-b border-slate-100 bg-slate-50 p-4">
              <label className="block">
                <span className="form-label">Note <b className="text-rose-500">*</b></span>
                <textarea autoFocus value={note} placeholder="e.g. Shared revised pricing and scheduled a callback" onChange={(event) => setNote(event.target.value)} />
              </label>
              <label className="mt-3 block">
                <span className="form-label">Follow-up date</span>
                <input type="date" value={followUpDate} min={today} onChange={(event) => setFollowUpDate(event.target.value)} />
              </label>
              <div className="mt-4 flex flex-wrap gap-2">
                <button disabled={saving} className="btn"><Save size={16} /> {saving ? 'Saving...' : 'Save follow-up'}</button>
                <button type="button" disabled={saving} className="btn-secondary" onClick={closeForm}>Cancel</button>
              </div>
            </form>
          )}
          {followups.length ? (
            <div className="divide-y divide-slate-100">
              {followups.map((item) => (
                <div className="px-5 py-4" key={item.id}>
                  <p className="text-sm leading-6 text-slate-700">{item.note}</p>
                  <p className="mt-2 text-xs text-slate-500">{item.follow_up_date ? `Follow-up: ${formatDate(item.follow_up_date)} / ` : ''}{item.created_by_name} / {formatDate(item.created_at)}</p>
                </div>
              ))}
            </div>
          ) : (
            <Empty label="No follow-ups yet" detail="Record a note after your next customer conversation." />
          )}
        </Panel>
      </div>
    </>
  );
}

export function Products() {
  const [rows, setRows] = useState<Product[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('name');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const load = () => {
    setLoading(true);
    setError('');
    api
      .get('/products', { params: { search: query, category } })
      .then((response) => setRows(response.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load products.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const categories = useMemo(() => Array.from(new Set(rows.map((product) => product.category).filter(Boolean))).sort(), [rows]);
  const sorted = useMemo(() => {
    const copy = [...rows];
    if (sort === 'name') copy.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'stock') copy.sort((a, b) => a.current_stock - b.current_stock);
    if (sort === 'price') copy.sort((a, b) => Number(b.unit_price) - Number(a.unit_price));
    return copy;
  }, [rows, sort]);
  const lowCount = rows.filter((product) => product.low_stock).length;

  return (
    <>
      <SectionTitle
        eyebrow="Operations"
        title="Products"
        description="Maintain SKU records, warehouse locations, pricing, and stock thresholds."
        action={
          <ActionLink to="new" roles={['ADMIN', 'WAREHOUSE']}>
            <Plus size={17} /> Add product
          </ActionLink>
        }
      />

      <div className="mb-5 grid gap-4 md:grid-cols-3">
        <MetricCard label="Products shown" value={rows.length} icon={Package} tone="cyan" detail="Based on current filters" />
        <MetricCard label="Low-stock items" value={lowCount} icon={AlertTriangle} tone={lowCount ? 'amber' : 'emerald'} detail={lowCount ? 'Review reorder levels' : 'Stock looks healthy'} />
        <MetricCard label="Total stock units" value={rows.reduce((sum, product) => sum + Number(product.current_stock || 0), 0)} icon={Boxes} tone="blue" detail="Available across listed SKUs" />
      </div>

      <Toolbar>
        <SearchField value={query} onChange={setQuery} placeholder="Search product name or SKU" onSubmit={load} />
        <select className="sm:w-48" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map((item) => <option value={item} key={item}>{item}</option>)}
        </select>
        <select className="sm:w-40" value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="name">Name</option>
          <option value="stock">Lowest stock</option>
          <option value="price">Highest price</option>
        </select>
        <button className="btn-secondary" onClick={load}><RefreshCw size={16} /> Apply</button>
      </Toolbar>

      {error && <div className="mb-4"><Error message={error} /></div>}
      <div className="table-wrap">
        {loading ? <Loading /> : (
          <>
            <div className="table-scroller">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Unit price</th>
                    <th>Stock status</th>
                    <th>Warehouse</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <p className="font-semibold text-slate-900">{product.name}</p>
                        <p className="font-mono text-xs text-slate-500">{product.sku}</p>
                      </td>
                      <td>{product.category}</td>
                      <td className="font-semibold text-slate-900">{money(product.unit_price)}</td>
                      <td>
                        {product.current_stock === 0 ? <Badge value="OUT" /> : product.low_stock ? <Badge value="LOW STOCK" /> : <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700"><StatusDot /> {product.current_stock} units</span>}
                      </td>
                      <td>{product.warehouse_location || '-'}</td>
                      <td>
                        <TableActions>
                          {allowed(['ADMIN', 'WAREHOUSE'], user?.role) && <IconAction label="Edit product" to={`${product.id}/edit`}><Edit3 size={16} /></IconAction>}
                        </TableActions>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!sorted.length && (query || category ? <SearchEmpty /> : <Empty label="No products yet" detail="Add products to begin managing warehouse stock." />)}
          </>
        )}
      </div>
    </>
  );
}

const productDefaults = { name: '', sku: '', category: '', unit_price: '', current_stock: '0', minimum_stock: '0', warehouse_location: '' };

export function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState<any>(productDefaults);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    if (!id) return;
    api
      .get(`/products/${id}`)
      .then((response) => setForm(response.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load product.'))
      .finally(() => setLoading(false));
  }, [id]);

  const update = (key: string, value: string) => setForm({ ...form, [key]: value });
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await (id ? api.put(`/products/${id}`, form) : api.post('/products', form));
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save product.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading label="Loading product details..." />;

  return (
    <>
      <SectionTitle eyebrow="Operations" title={id ? 'Edit product' : 'Add product'} description="Set catalogue details, pricing, stock level, and warehouse threshold information." />
      <form className="surface p-5 sm:p-6" onSubmit={save}>
        {error && <div className="mb-5"><Error message={error} /></div>}
        <div className="grid gap-5 md:grid-cols-2">
          <label>
            <span className="form-label">Product name <b className="text-rose-500">*</b></span>
            <input required value={form.name || ''} onChange={(event) => update('name', event.target.value)} placeholder="Product name" />
          </label>
          <label>
            <span className="form-label">SKU <b className="text-rose-500">*</b></span>
            <input required value={form.sku || ''} onChange={(event) => update('sku', event.target.value)} placeholder="Unique SKU" />
          </label>
          <label>
            <span className="form-label">Category <b className="text-rose-500">*</b></span>
            <input required value={form.category || ''} onChange={(event) => update('category', event.target.value)} placeholder="Category" />
          </label>
          <label>
            <span className="form-label">Warehouse location</span>
            <input value={form.warehouse_location || ''} onChange={(event) => update('warehouse_location', event.target.value)} placeholder="Shelf, aisle, or location" />
          </label>
          <label>
            <span className="form-label">Unit price <b className="text-rose-500">*</b></span>
            <input required min="0.01" step="0.01" type="number" value={form.unit_price || ''} onChange={(event) => update('unit_price', event.target.value)} />
          </label>
          <div className="grid gap-5 sm:grid-cols-2">
            <label>
              <span className="form-label">Current stock</span>
              <input min="0" step="1" type="number" value={form.current_stock || '0'} onChange={(event) => update('current_stock', event.target.value)} />
            </label>
            <label>
              <span className="form-label">Minimum stock</span>
              <input min="0" step="1" type="number" value={form.minimum_stock || '0'} onChange={(event) => update('minimum_stock', event.target.value)} />
            </label>
          </div>
        </div>
        <FormActions saving={saving} submitLabel="Save product" onCancel={() => navigate('/products')} />
      </form>
    </>
  );
}

export function Inventory() {
  const [rows, setRows] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState({ product_id: '', quantity: '', movement_type: 'IN', reason: '' });
  const [query, setQuery] = useState('');
  const [movement, setMovement] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    Promise.all([api.get('/inventory/movements'), api.get('/products')])
      .then(([movementResponse, productResponse]) => {
        setRows(movementResponse.data.data);
        setProducts(productResponse.data.data);
      })
      .catch((err) => setError(err.response?.data?.message || 'Could not load inventory.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const filtered = useMemo(() => rows.filter((row) => {
    const matchQuery = !query || `${row.product_name} ${row.sku} ${row.reason}`.toLowerCase().includes(query.toLowerCase());
    const matchMovement = !movement || row.movement_type === movement;
    return matchQuery && matchMovement;
  }), [rows, query, movement]);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await api.post('/inventory/movements', form);
      setForm({ product_id: '', quantity: '', movement_type: 'IN', reason: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update stock.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <SectionTitle eyebrow="Warehouse" title="Inventory" description="Record stock movement and audit warehouse activity by product, reason, user, and date." />
      {error && <div className="mb-4"><Error message={error} /></div>}

      <div className="grid gap-6 xl:grid-cols-[400px_1fr]">
        <form onSubmit={save} className="surface h-fit p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-slate-950">Record movement</h2>
            <p className="mt-1 text-sm leading-6 text-slate-500">Every stock change is written to movement history.</p>
          </div>
          <div className="space-y-4">
            <label>
              <span className="form-label">Product <b className="text-rose-500">*</b></span>
              <select required value={form.product_id} onChange={(event) => setForm({ ...form, product_id: event.target.value })}>
                <option value="">Select product</option>
                {products.map((product) => <option value={product.id} key={product.id}>{product.name} / {product.current_stock} in stock</option>)}
              </select>
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className="form-label">Quantity <b className="text-rose-500">*</b></span>
                <input required min="1" type="number" value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} />
              </label>
              <label>
                <span className="form-label">Movement</span>
                <select value={form.movement_type} onChange={(event) => setForm({ ...form, movement_type: event.target.value })}>
                  <option value="IN">Stock in</option>
                  <option value="OUT">Stock out</option>
                </select>
              </label>
            </div>
            <label>
              <span className="form-label">Reason <b className="text-rose-500">*</b></span>
              <input required value={form.reason} placeholder="Purchase, adjustment, sample issue, etc." onChange={(event) => setForm({ ...form, reason: event.target.value })} />
            </label>
          </div>
          <button disabled={saving} className="btn mt-5 w-full"><Save size={16} /> {saving ? 'Recording...' : 'Record movement'}</button>
        </form>

        <section className="table-wrap">
          <div className="border-b border-slate-200 p-4">
            <div className="mb-3 flex flex-col gap-3 sm:flex-row">
              <SearchField value={query} onChange={setQuery} placeholder="Search movement history" />
              <select className="sm:w-44" value={movement} onChange={(event) => setMovement(event.target.value)}>
                <option value="">All movement</option>
                <option value="IN">Stock in</option>
                <option value="OUT">Stock out</option>
              </select>
            </div>
          </div>
          {loading ? <Loading /> : (
            <>
              <div className="table-scroller">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Movement</th>
                      <th>Reason</th>
                      <th>Created by</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <p className="font-semibold text-slate-900">{row.product_name}</p>
                          <p className="font-mono text-xs text-slate-500">{row.sku}</p>
                        </td>
                        <td><Badge value={row.movement_type} /> <span className="ml-2 font-semibold">{row.quantity}</span></td>
                        <td className="max-w-xs truncate">{row.reason}</td>
                        <td>{row.created_by_name}</td>
                        <td className="text-slate-500">{formatDate(row.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!filtered.length && (query || movement ? <SearchEmpty /> : <Empty label="No stock movements yet" detail="Record an IN or OUT movement to start the audit trail." />)}
            </>
          )}
        </section>
      </div>
    </>
  );
}

export function Challans() {
  const [rows, setRows] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const load = () => {
    setLoading(true);
    setError('');
    api
      .get('/challans')
      .then((response) => setRows(response.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load challans.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const filtered = useMemo(() => rows.filter((row) => {
    const matchQuery = !query || `${row.challan_number} ${row.customer_name} ${row.created_by_name}`.toLowerCase().includes(query.toLowerCase());
    const matchStatus = !status || row.status === status;
    return matchQuery && matchStatus;
  }), [rows, query, status]);

  const counts = {
    draft: rows.filter((row) => row.status === 'DRAFT').length,
    confirmed: rows.filter((row) => row.status === 'CONFIRMED').length,
    cancelled: rows.filter((row) => row.status === 'CANCELLED').length,
  };

  return (
    <>
      <SectionTitle
        eyebrow="Sales workflow"
        title="Sales challans"
        description="Create, review, confirm, and track outgoing sales documents with stock-safe status handling."
        action={
          allowed(['ADMIN', 'SALES'], user?.role) && (
            <Link className="btn" to="new"><Plus size={17} /> Create challan</Link>
          )
        }
      />

      <div className="mb-5 grid gap-4 md:grid-cols-3">
        <MetricCard label="Draft" value={counts.draft} icon={FileText} tone="blue" detail="Awaiting confirmation" />
        <MetricCard label="Confirmed" value={counts.confirmed} icon={CheckCircle2} tone="emerald" detail="Stock deducted" />
        <MetricCard label="Cancelled" value={counts.cancelled} icon={XCircle} tone="rose" detail="Stopped before confirmation" />
      </div>

      <Toolbar>
        <SearchField value={query} onChange={setQuery} placeholder="Search challan, customer, or creator" />
        <select className="sm:w-48" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">All statuses</option>
          <option value="DRAFT">Draft</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <button className="btn-secondary" onClick={load}><RefreshCw size={16} /> Refresh</button>
      </Toolbar>

      {error && <div className="mb-4"><Error message={error} /></div>}
      <div className="table-wrap">
        {loading ? <Loading /> : (
          <>
            <div className="table-scroller">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Challan</th>
                    <th>Customer</th>
                    <th>Quantity</th>
                    <th>Status</th>
                    <th>Created by</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <p className="font-semibold text-slate-900">{row.challan_number}</p>
                        <p className="text-xs text-slate-500">{formatDate(row.created_at)}</p>
                      </td>
                      <td>{row.customer_name}</td>
                      <td>{row.total_quantity} units</td>
                      <td><Badge value={row.status} /></td>
                      <td>{row.created_by_name}</td>
                      <td>
                        <TableActions>
                          <IconAction label="View challan" to={`${row.id}`}><Eye size={16} /></IconAction>
                        </TableActions>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!filtered.length && (query || status ? <SearchEmpty /> : <Empty label="No challans yet" detail="Create your first sales challan to start this workflow." />)}
          </>
        )}
      </div>
    </>
  );
}

export function ChallanForm() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [customer, setCustomer] = useState('');
  const [items, setItems] = useState([{ product_id: '', quantity: '1' }]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([api.get('/customers', { params: { limit: 100 } }), api.get('/products')])
      .then(([customerResponse, productResponse]) => {
        setCustomers(customerResponse.data.data.items);
        setProducts(productResponse.data.data);
      })
      .catch((err) => setError(err.response?.data?.message || 'Could not load challan inputs.'))
      .finally(() => setLoading(false));
  }, []);

  const total = items.reduce((sum, item) => sum + Number(products.find((product) => String(product.id) === item.product_id)?.unit_price || 0) * Number(item.quantity || 0), 0);
  const totalUnits = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const response = await api.post('/challans', { customer_id: customer, items });
      navigate(`/challans/${response.data.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create challan.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading label="Preparing challan form..." />;

  return (
    <>
      <SectionTitle eyebrow="Sales workflow" title="Create sales challan" description="Choose a customer, add product quantities, and save the document as a draft before confirmation." />
      {error && <div className="mb-4"><Error message={error} /></div>}
      <form onSubmit={save} className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <section className="surface p-5 sm:p-6">
            <div className="mb-5">
              <h2 className="text-base font-semibold text-slate-950">Customer</h2>
              <p className="mt-1 text-sm text-slate-500">The selected customer will be attached to the challan record.</p>
            </div>
            <label>
              <span className="form-label">Select customer <b className="text-rose-500">*</b></span>
              <select required value={customer} onChange={(event) => setCustomer(event.target.value)}>
                <option value="">Choose a customer</option>
                {customers.map((item) => <option value={item.id} key={item.id}>{item.name}{item.business_name ? ` / ${item.business_name}` : ''}</option>)}
              </select>
            </label>
          </section>

          <section className="surface p-5 sm:p-6">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-950">Products and quantities</h2>
                <p className="mt-1 text-sm text-slate-500">Product snapshots are stored with the challan for reliable history.</p>
              </div>
              <button type="button" className="btn-secondary" onClick={() => setItems([...items, { product_id: '', quantity: '1' }])}>
                <Plus size={16} /> Add line
              </button>
            </div>
            <div className="space-y-3">
              {items.map((item, index) => {
                const product = products.find((candidate) => String(candidate.id) === item.product_id);
                return (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3" key={index}>
                    <div className="grid gap-3 md:grid-cols-[1fr_120px_40px]">
                      <select required value={item.product_id} onChange={(event) => setItems(items.map((candidate, itemIndex) => itemIndex === index ? { ...candidate, product_id: event.target.value } : candidate))}>
                        <option value="">Select product</option>
                        {products.map((candidate) => <option key={candidate.id} value={candidate.id}>{candidate.name} / {candidate.sku}</option>)}
                      </select>
                      <input min="1" required type="number" aria-label="Quantity" value={item.quantity} onChange={(event) => setItems(items.map((candidate, itemIndex) => itemIndex === index ? { ...candidate, quantity: event.target.value } : candidate))} />
                      <button type="button" aria-label="Remove line" title="Remove line" className="icon-btn h-10 w-10" disabled={items.length === 1} onClick={() => setItems(items.filter((_, itemIndex) => itemIndex !== index))}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                    {product && (
                      <div className="mt-3 grid gap-2 text-xs text-slate-500 sm:grid-cols-3">
                        <span>SKU: <b className="text-slate-700">{product.sku}</b></span>
                        <span>Available: <b className={product.low_stock ? 'text-amber-700' : 'text-slate-700'}>{product.current_stock}</b></span>
                        <span>Unit price: <b className="text-slate-700">{money(product.unit_price)}</b></span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="surface h-fit p-5 xl:sticky xl:top-24">
          <h2 className="text-base font-semibold text-slate-950">Challan summary</h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">Drafts can be reviewed before stock is deducted.</p>
          <div className="mt-5 space-y-3 border-y border-slate-100 py-4 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Lines</span><b>{items.length}</b></div>
            <div className="flex justify-between"><span className="text-slate-500">Total units</span><b>{totalUnits}</b></div>
            <div className="flex justify-between"><span className="text-slate-500">Estimated value</span><b>{money(total)}</b></div>
          </div>
          <button disabled={saving} className="btn mt-5 w-full"><Save size={16} /> {saving ? 'Saving...' : 'Save draft'}</button>
          <button type="button" className="btn-secondary mt-3 w-full" onClick={() => navigate('/challans')}>Cancel</button>
        </aside>
      </form>
    </>
  );
}

export function ChallanDetail() {
  const { id } = useParams();
  const [record, setRecord] = useState<any>();
  const [error, setError] = useState('');
  const [acting, setActing] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const load = () => {
    setError('');
    api
      .get(`/challans/${id}`)
      .then((response) => setRecord(response.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load challan.'));
  };

  useEffect(load, [id]);

  if (error && !record) return <Error message={error} />;
  if (!record) return <Loading label="Loading challan detail..." />;

  const totalValue = record.items.reduce((sum: number, item: any) => sum + Number(item.unit_price_snapshot || 0) * Number(item.quantity || 0), 0);
  const action = async (kind: 'confirm' | 'cancel') => {
    if (!confirm(`Are you sure you want to ${kind} this challan?`)) return;
    setActing(kind);
    setError('');
    try {
      await api.post(`/challans/${id}/${kind}`);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed.');
    } finally {
      setActing('');
    }
  };

  return (
    <>
      <SectionTitle
        eyebrow="Challan detail"
        title={record.challan_number}
        description={`Sales challan for ${record.customer_name}`}
        action={<Badge value={record.status} />}
      />
      {error && <div className="mb-4"><Error message={error} /></div>}

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <InfoTile label="Customer" value={record.customer_name} />
        <InfoTile label="Created by" value={record.created_by_name} />
        <InfoTile label="Estimated value" value={money(totalValue)} />
      </div>

      <div className="table-wrap">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-950">Product snapshot</h2>
            <p className="mt-1 text-sm text-slate-500">{record.total_quantity} total units across {record.items.length} line items</p>
          </div>
          {record.status === 'DRAFT' && allowed(['ADMIN', 'SALES'], user?.role) && (
            <div className="flex flex-wrap gap-2">
              <button className="btn" disabled={Boolean(acting)} onClick={() => action('confirm')}><CheckCircle2 size={17} /> {acting === 'confirm' ? 'Confirming...' : 'Confirm'}</button>
              <button className="btn-danger" disabled={Boolean(acting)} onClick={() => action('cancel')}><XCircle size={17} /> {acting === 'cancel' ? 'Cancelling...' : 'Cancel'}</button>
            </div>
          )}
        </div>
        <div className="table-scroller">
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Unit price</th>
                <th>Quantity</th>
                <th>Line value</th>
              </tr>
            </thead>
            <tbody>
              {record.items.map((item: any) => (
                <tr key={item.id}>
                  <td className="font-semibold text-slate-900">{item.product_name_snapshot}</td>
                  <td className="font-mono">{item.sku_snapshot}</td>
                  <td>{money(item.unit_price_snapshot)}</td>
                  <td>{item.quantity}</td>
                  <td className="font-semibold text-slate-900">{money(Number(item.unit_price_snapshot) * Number(item.quantity))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <button className="btn-secondary mt-5" onClick={() => navigate('/challans')}>
        <ArrowLeft size={16} /> Back to challans
      </button>
    </>
  );
}
