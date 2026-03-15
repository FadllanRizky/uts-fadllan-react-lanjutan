import { useEffect, useState, useCallback } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import Modal from "../components/Modal";
import { 
  Plus, Edit, Trash2, ToggleLeft, ToggleRight, Users, Award, Search 
} from "lucide-react";

function MahasiswaList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");
  
  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  
  // Form state
  const [form, setForm] = useState({
    name: "",
    nim: "",
    jurusan: "",
    ipk: "",
    isactive: true
  });

  // Dibungkus useCallback agar bisa dipanggil di useEffect dengan aman
  const getData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await API.get("/mahasiswa");
      
      if (Array.isArray(res.data)) {
        setData(res.data);
      } else if (res.data?.data && Array.isArray(res.data.data)) {
        setData(res.data.data);
      } else {
        setError("Format data tidak sesuai dari server");
      }
    } catch (err) {
      console.error("Error fetching:", err);
      setError("Gagal mengambil data. Pastikan Backend aktif.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getData();
  }, [getData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // --- Action Handlers ---

  const openAddModal = () => {
    setSelectedMahasiswa(null);
    setForm({ name: "", nim: "", jurusan: "", ipk: "", isactive: true });
    setModalOpen(true);
  };

  const openEditModal = (mhs) => {
    setSelectedMahasiswa(mhs);
    setForm({
      name: mhs.name || "",
      nim: mhs.nim || "",
      jurusan: mhs.jurusan || "",
      ipk: mhs.ipk || "",
      isactive: mhs.isactive ?? true
    });
    setModalOpen(true);
  };

  const openDeleteModal = (mhs) => {
    setSelectedMahasiswa(mhs);
    setDeleteModalOpen(true);
  };

  const handleSubmit = async (e) => {
    if(e) e.preventDefault(); // Mencegah reload jika menggunakan tag <form>
    
    if (!form.name || !form.nim || !form.jurusan) {
      return alert("Nama, NIM, dan Jurusan wajib diisi!");
    }

    try {
      if (selectedMahasiswa) {
        // Update (Pastikan ID sesuai dengan field di DB Anda, misal: _id atau id)
        const id = selectedMahasiswa.id || selectedMahasiswa._id;
        await API.put(`/mahasiswa/${id}`, form);
        alert("Data berhasil diupdate");
      } else {
        // Create
        await API.post("/mahasiswa", form);
        alert("Mahasiswa berhasil ditambahkan");
      }
      setModalOpen(false);
      getData();
    } catch (err) {
      alert("Gagal menyimpan: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async () => {
    const id = selectedMahasiswa?.id || selectedMahasiswa?._id;
    if (!id) return;

    try {
      await API.delete(`/mahasiswa/${id}`);
      setDeleteModalOpen(false);
      getData();
    } catch (err) {
      alert("Gagal menghapus data");
    }
  };

  const toggleStatus = async (mhs) => {
    const id = mhs.id || mhs._id;
    try {
      await API.put(`/mahasiswa/${id}`, { ...mhs, isactive: !mhs.isactive });
      getData();
    } catch (err) {
      alert("Gagal mengubah status");
    }
  };

  // Filter Logic
  const filteredData = data.filter(mhs => 
    mhs.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mhs.nim?.toString().includes(searchTerm)
  );

  // Stats Logic
  const totalMahasiswa = data.length;
  const aktifMahasiswa = data.filter(m => m.isactive).length;
  const rataIpk = data.length > 0 
    ? (data.reduce((sum, m) => sum + parseFloat(m.ipk || 0), 0) / data.length).toFixed(2)
    : 0;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Navbar />
      
      <div className="container mx-auto px-6 py-8">
        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm opacity-80">Total Mahasiswa</p>
                <p className="text-3xl font-bold">{totalMahasiswa}</p>
              </div>
              <Users size={40} className="opacity-40" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm opacity-80">Aktif</p>
                <p className="text-3xl font-bold">{aktifMahasiswa}</p>
              </div>
              <ToggleRight size={40} className="opacity-40" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm opacity-80">Rata-rata IPK</p>
                <p className="text-3xl font-bold">{rataIpk}</p>
              </div>
              <Award size={40} className="opacity-40" />
            </div>
          </div>
        </div>

        {/* Search & Add */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 text-gray-500" size={20} />
            <input
              className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 focus:border-blue-500 outline-none"
              placeholder="Cari Nama atau NIM..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-2.5 rounded-lg font-semibold transition-all"
          >
            <Plus size={20} /> Tambah Mahasiswa
          </button>
        </div>

        {/* Table Container */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-800/50">
              <tr>
                <th className="p-4 text-gray-400 font-medium">Mahasiswa</th>
                <th className="p-4 text-gray-400 font-medium">Jurusan</th>
                <th className="p-4 text-gray-400 font-medium">IPK</th>
                <th className="p-4 text-gray-400 font-medium">Status</th>
                <th className="p-4 text-gray-400 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {loading ? (
                 <tr><td colSpan="5" className="p-10 text-center">Loading data...</td></tr>
              ) : filteredData.map((mhs) => (
                <tr key={mhs.id || mhs._id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="p-4">
                    <div className="font-semibold text-white">{mhs.name}</div>
                    <div className="text-sm text-gray-500">{mhs.nim}</div>
                  </td>
                  <td className="p-4 text-gray-300">{mhs.jurusan}</td>
                  <td className="p-4">
                    <span className="bg-gray-800 px-2 py-1 rounded text-blue-400 font-mono">
                      {mhs.ipk}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-full border ${mhs.isactive ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>
                      {mhs.isactive ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => openEditModal(mhs)} className="p-2 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors"><Edit size={18}/></button>
                      <button onClick={() => toggleStatus(mhs)} className="p-2 hover:bg-yellow-500/20 text-yellow-400 rounded-lg transition-colors">{mhs.isactive ? <ToggleLeft size={18}/> : <ToggleRight size={18}/>}</button>
                      <button onClick={() => openDeleteModal(mhs)} className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"><Trash2 size={18}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL ADD/EDIT */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={selectedMahasiswa ? "Edit Data" : "Tambah Baru"}
      >
        <div className="space-y-4 pt-2">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Nama Lengkap" className="w-full bg-gray-800 border border-gray-700 p-3 rounded-lg outline-none focus:border-blue-500" />
          <input name="nim" value={form.nim} onChange={handleChange} placeholder="NIM" className="w-full bg-gray-800 border border-gray-700 p-3 rounded-lg outline-none focus:border-blue-500" />
          <select name="jurusan" value={form.jurusan} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 p-3 rounded-lg outline-none focus:border-blue-500">
             <option value="">Pilih Jurusan</option>
             <option value="Teknik Informatika">Teknik Informatika</option>
             <option value="Sistem Informasi">Sistem Informasi</option>
             <option value="Teknik Komputer">Teknik Komputer</option>
          </select>
          <input name="ipk" type="number" step="0.01" value={form.ipk} onChange={handleChange} placeholder="IPK" className="w-full bg-gray-800 border border-gray-700 p-3 rounded-lg outline-none focus:border-blue-500" />
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <input type="checkbox" name="isactive" checked={form.isactive} onChange={handleChange} /> Status Aktif
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button onClick={() => setModalOpen(false)} className="px-4 py-2 text-gray-400 hover:text-white">Batal</button>
            <button onClick={handleSubmit} className="bg-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-blue-500">Simpan</button>
          </div>
        </div>
      </Modal>

      {/* MODAL DELETE */}
      <Modal 
        isOpen={deleteModalOpen} 
        onClose={() => setDeleteModalOpen(false)} 
        title="Konfirmasi Hapus"
      >
        <div className="pt-2">
          <p>Yakin ingin menghapus <span className="text-red-400 font-bold">{selectedMahasiswa?.name}</span>?</p>
          <div className="flex justify-end gap-3 mt-6">
            <button onClick={() => setDeleteModalOpen(false)} className="px-4 py-2 text-gray-400">Batal</button>
            <button onClick={handleDelete} className="bg-red-600 px-6 py-2 rounded-lg font-bold hover:bg-red-500">Hapus Sekarang</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default MahasiswaList;