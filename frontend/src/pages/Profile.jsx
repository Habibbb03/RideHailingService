import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Wallet, Car, ShieldCheck, ArrowLeft, Briefcase } from 'lucide-react';

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-12">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-20 gap-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <span className="font-extrabold text-xl tracking-tight text-slate-900">
              Profil Pengguna
            </span>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 animate-fade-in-up">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden relative">
          {/* Header Cover */}
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-blue-500 w-full"></div>
          
          <div className="px-8 pb-8 relative">
            {/* Avatar */}
            <div className="w-24 h-24 bg-white rounded-full p-1.5 absolute -top-12 border-2 border-white shadow-lg">
              <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-3xl font-extrabold text-indigo-600">
                {(user?.name || 'U').charAt(0).toUpperCase()}
              </div>
            </div>

            {/* Profile Info */}
            <div className="mt-14">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-extrabold text-slate-900">{user?.name || 'User'}</h2>
                  <p className="text-slate-500 flex items-center gap-2 mt-1 font-medium">
                    <Briefcase size={16} /> 
                    <span className="capitalize">{user?.role}</span>
                  </p>
                </div>
                <div className="px-4 py-2 bg-green-50 text-green-700 rounded-xl font-bold border border-green-100 flex items-center gap-2 shadow-sm">
                  <ShieldCheck size={18} /> Terverifikasi
                </div>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
                  <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl"><Mail size={20}/></div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</p>
                    <p className="text-slate-900 font-semibold mt-1">{user.email}</p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Phone size={20}/></div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">No. Handphone</p>
                    <p className="text-slate-900 font-semibold mt-1">{user.phone || 'Belum diatur'}</p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4 md:col-span-2">
                  <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl"><Wallet size={20}/></div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Saldo Tersedia</p>
                    <p className="text-3xl font-extrabold text-slate-900 mt-1">
                      Rp {Number(user.balance || 0).toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;
