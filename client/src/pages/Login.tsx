import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Error } from '../components/Common';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@fundsroom.test');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError((err as { response?: { data?: { message?: string } } }).response?.data?.message || 'We could not sign you in. Please check your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-[#f6f7f9] lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden border-r border-slate-200 bg-white lg:flex lg:flex-col">
        <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.12),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(20,184,166,0.12),_transparent_30%)]" />
        <div className="relative flex h-[76px] items-center gap-3 px-10">
          <div className="grid h-10 w-10 place-items-center rounded-md bg-blue-600 text-sm font-black text-white">F</div>
          <div>
            <p className="font-semibold text-slate-950">FundsRoom</p>
            <p className="text-xs text-slate-500">ERP + CRM workspace</p>
          </div>
        </div>
        <div className="relative flex flex-1 flex-col justify-center px-10 py-12">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
              <ShieldCheck size={16} />
              Secure employee access
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-950">A calmer command center for customers, stock, and sales challans.</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">Sign in to manage customer follow-ups, warehouse movement, product availability, and outgoing sales documents from one production-ready workspace.</p>
          </div>
          <div className="mt-10 max-w-xl rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['Customers', 'CRM records'],
                ['Inventory', 'Stock movement'],
                ['Challans', 'Sales workflow'],
              ].map(([label, detail]) => (
                <div key={label} className="rounded-md border border-slate-200 bg-white p-4">
                  <div className="mb-4 h-1.5 w-12 rounded-full bg-blue-500" />
                  <p className="text-sm font-semibold text-slate-950">{label}</p>
                  <p className="mt-1 text-xs text-slate-500">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="grid place-items-center px-4 py-8 sm:px-6">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-md bg-blue-600 text-sm font-black text-white">F</div>
              <div>
                <p className="font-semibold text-slate-950">FundsRoom</p>
                <p className="text-xs text-slate-500">ERP + CRM workspace</p>
              </div>
            </Link>
          </div>

          <div className="surface p-6 sm:p-8">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase text-blue-600">Employee portal</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Welcome back</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Use your workspace credentials to continue.</p>
            </div>

            {error && (
              <div className="mb-5">
                <Error message={error} />
              </div>
            )}

            <label className="block">
              <span className="form-label">Email address</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input className="pl-10" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="you@company.com" />
              </div>
            </label>

            <label className="mt-4 block">
              <span className="form-label">Password</span>
              <div className="relative">
                <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input className="pl-10 pr-10" type={show ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
                <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-500 hover:bg-slate-100">
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <button disabled={loading} className="btn mt-6 w-full">
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <ArrowRight size={17} />}
            </button>

            <div className="mt-6 rounded-md border border-blue-100 bg-blue-50 px-3 py-2.5 text-xs leading-5 text-blue-800">
              <b>Demo access</b>
              <br />
              admin@fundsroom.test / Password123!
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
