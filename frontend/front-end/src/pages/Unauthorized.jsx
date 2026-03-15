import { Link } from "react-router-dom";
import { Home, AlertOctagon, ArrowLeft, Lock } from "lucide-react";

function Unauthorized() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 to-red-800 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        {/* Animated 403 Text */}
        <div className="relative mb-8">
          <h1 className="text-[150px] md:text-[200px] font-bold text-white opacity-10 select-none">
            403
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-yellow-500/20 p-6 rounded-full animate-pulse">
              <Lock className="w-24 h-24 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Akses Ditolak
          </h2>
          <p className="text-gray-300 text-lg max-w-md mx-auto">
            Maaf, Anda tidak memiliki izin untuk mengakses halaman ini. 
            Silakan login dengan akun yang sesuai.
          </p>
        </div>

        {/* Security Warning */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 max-w-md mx-auto border border-yellow-500/30">
          <div className="flex items-start space-x-3 text-left">
            <AlertOctagon className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-yellow-500 font-semibold mb-2">
                Peringatan Keamanan
              </h3>
              <p className="text-gray-300 text-sm">
                Akses tidak sah ke halaman ini telah dicatat. Jika Anda yakin 
                seharusnya memiliki akses, silakan hubungi administrator.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/login"
            className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            <Lock size={20} />
            <span>Halaman Login</span>
          </Link>
          
          <Link
            to="/"
            className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            <Home size={20} />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-gray-400 text-sm">
          <p>Error 403 - Forbidden</p>
          <p className="mt-1">
            IP Address Anda telah dicatat untuk keperluan keamanan.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Unauthorized;