import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LogOut, User, MapPin, CheckCircle, Car, Clock, Navigation, Wallet, ChevronRight, Activity, Search, ShieldCheck, ArrowRight } from 'lucide-react';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [rides, setRides] = useState([]);
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [distance, setDistance] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    fetchRides();
  }, []);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const fetchRides = async () => {
    try {
      const token = localStorage.getItem('token');
      const u = JSON.parse(localStorage.getItem('user'));
      if (!u) return;

      if (u.role === 'driver') {
        const res = await axios.get(`${API_URL}/api/driver/rides/available`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRides(res.data.rides || []);
      } else if (u.role === 'penumpang') {
        const res = await axios.get(`${API_URL}/api/penumpang/history`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setRides(res.data.rides || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const requestRide = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/api/penumpang/rides`, {
        pickup_location: pickup,
        dropoff_location: dropoff,
        distance: parseFloat(distance)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchRides();
      setPickup(''); setDropoff(''); setDistance('');
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal memesan perjalanan');
    }
  };

  const acceptRide = async (rideId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`${API_URL}/api/driver/rides/${rideId}/accept`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchRides();
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menerima perjalanan');
    }
  };

  if (!user || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center animate-pulse">
          <div className="w-16 h-16 bg-indigo-200 rounded-full flex items-center justify-center mb-4">
            <Car className="text-indigo-600" size={32} />
          </div>
          <p className="text-slate-500 font-medium">Memuat Dashboard...</p>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed': return <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200">Selesai</span>;
      case 'requested': return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full border border-yellow-200">Menunggu</span>;
      case 'accepted': return <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full border border-blue-200">Diterima</span>;
      case 'on_trip': return <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full border border-purple-200">Sedang Jalan</span>;
      case 'cancelled': return <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full border border-red-200">Dibatalkan</span>;
      default: return <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full border border-slate-200">{status}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans pb-12">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <Car size={20} className="text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 hidden sm:block">
                RideHailing <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-blue-500">Pro</span>
              </span>
            </div>
            
            <div className="flex items-center gap-6">
              <button 
                onClick={() => navigate('/profile')}
                className="hidden sm:flex items-center gap-3 text-sm hover:opacity-80 transition-opacity text-left"
              >
                <div className="text-right">
                  <p className="font-bold text-slate-900 leading-tight">{user?.name || 'User'}</p>
                  <p className="text-slate-500 text-xs capitalize font-medium">{user?.role}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border-2 border-white shadow-sm hover:ring-2 hover:ring-indigo-300 transition-all">
                  {(user?.name || 'U').charAt(0).toUpperCase()}
                </div>
              </button>
              <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                <LogOut size={18} /> <span className="hidden sm:block">Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Welcome Banner */}
        <div className="mb-8 p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden shadow-xl animate-fade-in-up">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/30 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold mb-2">Halo, {user.name}! 👋</h2>
            <p className="text-slate-400 max-w-lg">
              {user.role === 'penumpang' ? 'Mau pergi ke mana hari ini? Pesan perjalanan Anda sekarang dengan mudah dan aman.' : 
               user.role === 'driver' ? 'Siap menarik penumpang? Cek orderan yang tersedia di bawah ini.' : 
               'Selamat datang di panel admin. Pantau aktivitas sistem dengan mudah.'}
            </p>
          </div>
        </div>

        {/* Role Specific Views */}
        
        {/* PENUMPANG VIEW */}
        {user.role === 'penumpang' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Booking Form */}
            <div className="lg:col-span-5 space-y-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                    <Navigation size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Pesan Perjalanan</h3>
                </div>
                
                <form onSubmit={requestRide} className="space-y-5">
                  <div className="relative">
                    <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-indigo-500 border-2 border-white shadow-sm z-10"></div>
                    <div className="absolute top-8 left-[21px] bottom-8 w-0.5 bg-slate-200 z-0"></div>
                    <input 
                      type="text" 
                      required 
                      placeholder="Lokasi Penjemputan..." 
                      value={pickup} 
                      onChange={e => setPickup(e.target.value)} 
                      className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl text-slate-900 transition-all font-medium sm:text-sm" 
                    />
                  </div>
                  
                  <div className="relative">
                    <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-rose-500 border-2 border-white shadow-sm z-10"></div>
                    <input 
                      type="text" 
                      required 
                      placeholder="Lokasi Tujuan..." 
                      value={dropoff} 
                      onChange={e => setDropoff(e.target.value)} 
                      className="block w-full pl-12 pr-4 py-3.5 bg-slate-50 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl text-slate-900 transition-all font-medium sm:text-sm" 
                    />
                  </div>
                  
                  <div className="pt-2 border-t border-slate-100 mt-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Estimasi Jarak</label>
                    <div className="flex items-center">
                      <input 
                        type="number" 
                        step="0.1" 
                        required 
                        placeholder="0.0" 
                        value={distance} 
                        onChange={e => setDistance(e.target.value)} 
                        className="block w-24 px-4 py-3 bg-slate-50 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-l-xl text-slate-900 font-bold sm:text-sm" 
                      />
                      <span className="inline-flex items-center px-4 py-3 rounded-r-xl border border-l-0 border-transparent bg-slate-100 text-slate-500 font-bold sm:text-sm">
                        KM
                      </span>
                    </div>
                  </div>
                  
                  <button type="submit" className="w-full flex items-center justify-center gap-2 mt-6 bg-slate-900 hover:bg-indigo-600 text-white font-bold py-4 px-4 rounded-xl shadow-lg shadow-slate-900/20 hover:shadow-indigo-500/30 transition-all duration-300 transform hover:-translate-y-0.5">
                    Order Sekarang <ArrowRight size={18} />
                  </button>
                </form>
              </div>
            </div>
            
            {/* History List */}
            <div className="lg:col-span-7 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-full min-h-[400px]">
                <div className="p-6 sm:p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                      <Activity size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">Riwayat Anda</h3>
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-2">
                  {rides.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-8">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                        <MapPin size={32} className="text-slate-300" />
                      </div>
                      <p className="text-slate-500 font-medium">Belum ada perjalanan.</p>
                      <p className="text-slate-400 text-sm mt-1">Pesan perjalanan pertama Anda sekarang!</p>
                    </div>
                  ) : (
                    <ul className="divide-y divide-slate-100">
                      {rides.map(r => (
                        <li key={r.id} className="p-4 sm:p-6 hover:bg-slate-50 transition-colors group cursor-default">
                          <div className="flex justify-between items-start mb-3">
                            {getStatusBadge(r.status)}
                            <span className="text-lg font-extrabold text-slate-900">Rp {Number(r.fare).toLocaleString('id-ID')}</span>
                          </div>
                          
                          <div className="flex items-start gap-4">
                            <div className="flex flex-col items-center mt-1">
                              <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                              <div className="w-0.5 h-6 bg-slate-200 my-1"></div>
                              <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-bold text-slate-900">{r.pickup_location}</p>
                              <p className="text-sm font-bold text-slate-900 mt-3">{r.dropoff_location}</p>
                            </div>
                          </div>
                          
                          <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            <span className="flex items-center gap-1"><Navigation size={14}/> {r.distance} KM</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
            
          </div>
        )}

        {/* DRIVER VIEW */}
        {user.role === 'driver' && (
          <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 sm:p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                    <Search size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Radar Orderan</h3>
                    <p className="text-sm font-medium text-slate-500">Mencari order penumpang di sekitar...</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-bold text-green-600 uppercase tracking-wide">Aktif</span>
                </div>
              </div>

              <div className="p-4 sm:p-6 bg-slate-50/30">
                {rides.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-center p-12 bg-white rounded-2xl border border-dashed border-slate-200">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                      <Clock size={32} className="text-slate-300" />
                    </div>
                    <p className="text-slate-500 font-medium text-lg">Belum ada orderan masuk.</p>
                    <p className="text-slate-400 text-sm mt-1">Sistem sedang memantau area Anda.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rides.map(r => (
                      <div key={r.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all group relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-green-50 to-transparent rounded-bl-full -z-0"></div>
                        
                        <div className="relative z-10">
                          <div className="flex justify-between items-start mb-4">
                            <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full uppercase tracking-wide">Order #{r.id}</span>
                            <span className="text-lg font-extrabold text-slate-900 text-right">
                              Rp {Number(r.fare).toLocaleString('id-ID')}
                            </span>
                          </div>

                          <div className="space-y-3 mb-6">
                            <div className="flex gap-3 items-start">
                              <div className="mt-0.5 p-1 bg-indigo-50 text-indigo-500 rounded"><MapPin size={14}/></div>
                              <div>
                                <p className="text-xs text-slate-400 font-semibold uppercase">Jemput</p>
                                <p className="text-sm font-bold text-slate-800">{r.pickup_location}</p>
                              </div>
                            </div>
                            <div className="flex gap-3 items-start">
                              <div className="mt-0.5 p-1 bg-rose-50 text-rose-500 rounded"><Navigation size={14}/></div>
                              <div>
                                <p className="text-xs text-slate-400 font-semibold uppercase">Tujuan</p>
                                <p className="text-sm font-bold text-slate-800">{r.dropoff_location}</p>
                              </div>
                            </div>
                            <div className="flex gap-3 items-start">
                              <div className="mt-0.5 p-1 bg-slate-100 text-slate-500 rounded"><Activity size={14}/></div>
                              <div>
                                <p className="text-xs text-slate-400 font-semibold uppercase">Jarak</p>
                                <p className="text-sm font-bold text-slate-800">{r.distance} KM</p>
                              </div>
                            </div>
                          </div>

                          <button 
                            onClick={() => acceptRide(r.id)} 
                            className="w-full flex items-center justify-center gap-2 bg-green-50 hover:bg-green-600 text-green-700 hover:text-white border border-green-200 hover:border-green-600 font-bold py-3 px-4 rounded-xl transition-all duration-300"
                          >
                            Terima Order <CheckCircle size={18} className="group-hover:scale-110 transition-transform" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ADMIN VIEW */}
        {user.role === 'admin' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center"><User size={24}/></div>
              <div>
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Manajemen User</p>
                <p className="text-slate-900 font-extrabold text-2xl mt-1">Aktif</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center"><Car size={24}/></div>
              <div>
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Data Kendaraan</p>
                <p className="text-slate-900 font-extrabold text-2xl mt-1">Aktif</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center"><Activity size={24}/></div>
              <div>
                <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Aktivitas Ride</p>
                <p className="text-slate-900 font-extrabold text-2xl mt-1">Aktif</p>
              </div>
            </div>
            
            <div className="col-span-1 md:col-span-3 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center mt-4">
              <div className="w-20 h-20 mx-auto bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck size={32} className="text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Sistem Monitoring</h3>
              <p className="text-slate-500 max-w-lg mx-auto">
                Admin dashboard memberikan kontrol penuh melalui endpoint API `/api/users` dan `/api/vehicles`. Silakan integrasikan dengan Postman untuk pengujian CRUD.
              </p>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default Dashboard;
