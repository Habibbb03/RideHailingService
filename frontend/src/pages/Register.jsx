import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Car, Mail, Lock, User, Phone, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'penumpang',
    phone: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      await axios.post(`${API_URL}/api/auth/register`, formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registrasi gagal');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-slate-50 font-sans">
      
      {/* Left Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative z-10">
        <div className="w-full max-w-md animate-fade-in-up">
          
          <div className="mb-8 lg:hidden flex flex-col items-center">
            <div className="w-16 h-16 bg-gradient-to-tr from-pink-500 to-rose-400 rounded-2xl flex items-center justify-center shadow-lg mb-4">
              <Car size={32} className="text-white" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">RideHailing</h2>
          </div>

          <div className="mb-8 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Buat Akun Baru</h2>
            <p className="text-slate-500 mt-2">Gabung sekarang dan nikmati perjalanan tanpa batas.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            {error && (
              <div className="p-4 rounded-xl bg-red-50/50 border border-red-100 text-red-600 text-sm flex items-center gap-3 animate-fade-in-up">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Nama */}
              <div className="col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Lengkap</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-pink-500 transition-colors">
                    <User size={20} />
                  </div>
                  <input
                    name="name"
                    type="text"
                    required
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 transition-all shadow-sm"
                    placeholder="Budi Santoso"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-pink-500 transition-colors">
                    <Mail size={20} />
                  </div>
                  <input
                    name="email"
                    type="email"
                    required
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 transition-all shadow-sm"
                    placeholder="nama@email.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-pink-500 transition-colors">
                    <Lock size={20} />
                  </div>
                  <input
                    name="password"
                    type="password"
                    required
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 transition-all shadow-sm"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-semibold text-slate-700 mb-2">No. HP</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-pink-500 transition-colors">
                    <Phone size={20} />
                  </div>
                  <input
                    name="phone"
                    type="text"
                    required
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500 transition-all shadow-sm"
                    placeholder="0812..."
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Role Select */}
              <div className="col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Tipe Akun</label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${formData.role === 'penumpang' ? 'border-pink-500 bg-pink-50/50 text-pink-700 shadow-sm' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}>
                    <input type="radio" name="role" value="penumpang" className="hidden" checked={formData.role === 'penumpang'} onChange={handleChange} />
                    <MapPin size={24} />
                    <span className="font-semibold text-sm">Penumpang</span>
                  </label>
                  
                  <label className={`cursor-pointer border-2 rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${formData.role === 'driver' ? 'border-pink-500 bg-pink-50/50 text-pink-700 shadow-sm' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}>
                    <input type="radio" name="role" value="driver" className="hidden" checked={formData.role === 'driver'} onChange={handleChange} />
                    <Car size={24} />
                    <span className="font-semibold text-sm">Driver</span>
                  </label>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 mt-4 bg-slate-900 hover:bg-pink-600 text-white font-semibold rounded-xl shadow-lg shadow-slate-900/20 hover:shadow-pink-500/30 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
            >
              {isLoading ? 'Memproses...' : 'Buat Akun'}
              {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Sudah punya akun?{' '}
            <Link to="/login" className="font-semibold text-pink-600 hover:text-pink-500 transition-colors">
              Masuk sekarang
            </Link>
          </p>
        </div>
      </div>

      {/* Right Panel - Branding (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-[10%] -right-[10%] w-[70%] h-[70%] rounded-full bg-pink-600/30 blur-[100px]"></div>
          <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-rose-500/20 blur-[100px]"></div>
        </div>
        
        <div className="relative z-10 p-12 flex flex-col items-center text-center animate-fade-in-up">
          <div className="w-24 h-24 bg-gradient-to-tr from-pink-500 to-rose-400 rounded-3xl flex items-center justify-center shadow-2xl mb-8 animate-float">
            <User size={48} className="text-white" />
          </div>
          <h1 className="text-5xl font-extrabold text-white tracking-tight mb-6">
            Mulai <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400">Perjalanan</span> Anda
          </h1>
          <p className="text-lg text-slate-300 max-w-md leading-relaxed">
            Bergabung dengan ribuan pengguna lain. Menjadi penumpang yang mencari kenyamanan, atau driver yang mencari peluang.
          </p>
          
          <div className="mt-12 flex gap-4 text-sm font-medium text-slate-400 bg-white/5 backdrop-blur-md py-3 px-6 rounded-full border border-white/10">
            <span className="flex items-center gap-2"><ShieldCheck size={18} className="text-pink-400"/> Terverifikasi</span>
            <span className="w-1 h-1 rounded-full bg-slate-600 my-auto"></span>
            <span className="flex items-center gap-2"><Phone size={18} className="text-rose-400"/> Bantuan 24/7</span>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Register;
