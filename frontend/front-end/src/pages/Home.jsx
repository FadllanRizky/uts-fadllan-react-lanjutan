import Navbar from "../components/Navbar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Info, Mail, User, Calendar, BookOpen } from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
      <Navbar />
      <Header />
      
      <div className="flex-grow container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Section */}
          <div className="bg-gray-900 rounded-2xl p-8 mb-8 border border-gray-800">
            <h2 className="text-3xl font-bold text-white mb-4">Selamat Datang! 👋</h2>
            <p className="text-gray-400 text-lg">
Selamat datang di Sistem Manajemen Mahasiswa UTS React Lanjutan
            </p>
          </div>

          {/* About Section */}
          <div className="bg-gray-900 rounded-2xl p-8 mb-8 border border-gray-800">
            <div className="flex items-center space-x-3 mb-6">
              <Info className="text-blue-500" size={28} />
              <h3 className="text-2xl font-semibold text-white">Tentang Website Mahasiswa</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Website ini merupakan sistem manajemen mahasiswa yang dibangun menggunakan React.js 
              untuk frontend dan Node.js untuk backend. Sistem ini memungkinkan pengguna untuk 
              melakukan manajemen data mahasiswa dengan fitur CRUD lengkap, serta menyediakan 
              dashboard informasi yang interaktif dan mudah digunakan.
            </p>
          </div>

          {/* Contact Section */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <div className="flex items-center space-x-3 mb-6">
              <Mail className="text-blue-500" size={28} />
              <h3 className="text-2xl font-semibold text-white">Contact</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <User className="text-gray-500 mt-1" size={20} />
                <div>
                  <p className="text-white font-medium">Nama</p>
                  <p className="text-gray-400">Fadllan Rizky</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Calendar className="text-gray-500 mt-1" size={20} />
                <div>
                  <p className="text-white font-medium">Tempat, Tanggal Lahir</p>
                  <p className="text-gray-400">PadangSidimpuan, 27 November 2005</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <BookOpen className="text-gray-500 mt-1" size={20} />
                <div>
                  <p className="text-white font-medium">Pelatihan</p>
                  <p className="text-gray-400">React Lanjutan</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <User className="text-gray-500 mt-1" size={20} />
                <div>
                  <p className="text-white font-medium">Instruktur</p>
                  <p className="text-gray-400">Eka Rahma</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Home;