import { useEffect, useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";
import Modal from "../components/Modal";
import { 
  Plus, 
  Edit, 
  Trash2, 
  ToggleLeft, 
  ToggleRight,
  Users,
  Award,
  Search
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

  const getData = async () => {
    try {
      setLoading(true);
      setError("");
      
      // Coba tanpa /api di path
      const res = await API.get("/mahasiswa");
      // Atau coba ini:
      // const res = await API.get("/students");
      // const res = await API.get("/users");
      
      console.log("Response data:", res.data); // Cek struktur data
      
      // Pastikan res.data adalah array
      if (Array.isArray(res.data)) {
        setData(res.data);
      } else if (res.data.data && Array.isArray(res.data.data)) {
        // Jika response berbentuk { data: [...] }
        setData(res.data.data);
      } else {
        console.error("Unexpected data structure:", res.data);
        setError("Format data tidak sesuai");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setError(error.response?.data?.message || "Gagal mengambil data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({
      ...form,
      [e.target.name]: value
    });
  };

  const openAddModal = () => {
    setForm({
      name: "",
      nim: "",
      jurusan: "",
      ipk: "",
      isactive: true
    });
    setSelectedMahasiswa(null);
    setModalOpen(true);
  };

  const openEditModal = (mhs) => {
    setForm(mhs);
    setSelectedMahasiswa(mhs);
    setModalOpen(true);
  };

  const openDeleteModal = (mhs) => {
    setSelectedMahasiswa(mhs);
    setDeleteModalOpen(true);
  };

  const submit = async () => {
    try {
      if (selectedMahasiswa) {
        await API.put(`/mahasiswa/${selectedMahasiswa.id}`, form);
        // Atau coba:
        // await API.put(`/students/${selectedMahasiswa.id}`, form);
      } else {
        await API.post("/mahasiswa", form);
        // Atau coba:
        // await API.post("/students", form);
      }
      setModalOpen(false);
      getData();
    } catch (error) {
      console.error("Error saving data:", error);
      alert("Gagal menyimpan data: " + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async () => {
    try {
      await API.delete(`/mahasiswa/${selectedMahasiswa.id}`);
      // Atau coba:
      // await API.delete(`/students/${selectedMahasiswa.id}`);
      setDeleteModalOpen(false);
      getData();
    } catch (error) {
      console.error("Error deleting data:", error);
      alert("Gagal menghapus data");
    }
  };

  const toggleStatus = async (mhs) => {
    try {
      await API.put(`/mahasiswa/${mhs.id}`, {
        ...mhs,
        isactive: !mhs.isactive
      });
      getData();
    } catch (error) {
      console.error("Error toggling status:", error);
    }
  };

  // Filter data based on search
  const filteredData = data.filter(mhs => 
    mhs.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mhs.nim?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mhs.jurusan?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate statistics
  const totalMahasiswa = data.length;
  const aktifMahasiswa = data.filter(m => m.isactive).length;
  const rataIpk = data.length > 0 
    ? (data.reduce((sum, m) => sum + parseFloat(m.ipk || 0), 0) / data.length).toFixed(2)
    : 0;

  // Tampilkan error jika ada
  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-100">
        <Navbar />
        <div className="container mx-auto px-6 py-8">
          <div className="bg-red-900/50 border border-red-800 text-red-200 px-6 py-4 rounded-lg">
            <h3 className="font-bold text-lg mb-2">Error:</h3>
            <p>{error}</p>
            <p className="text-sm mt-2">Pastikan backend sudah running di port yang benar</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Navbar />
      
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Manajemen Mahasiswa</h1>
          <p className="text-gray-400">Kelola data mahasiswa dengan mudah</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Mahasiswa</p>
                <p className="text-3xl font-bold text-white">{totalMahasiswa}</p>
              </div>
              <Users size={40} className="text-blue-200 opacity-75" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Mahasiswa Aktif</p>
                <p className="text-3xl font-bold text-white">{aktifMahasiswa}</p>
              </div>
              <ToggleRight size={40} className="text-green-200 opacity-75" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Rata-rata IPK</p>
                <p className="text-3xl font-bold text-white">{rataIpk}</p>
              </div>
              <Award size={40} className="text-purple-200 opacity-75" />
            </div>
          </div>
        </div>

        {/* Search and Add Button */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Cari mahasiswa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <button
            onClick={openAddModal}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <Plus size={20} />
            <span>Tambah Mahasiswa</span>
          </button>
        </div>

        {/* Table */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Nama</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">NIM</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Jurusan</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">IPK</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-gray-400">
                      <div className="flex justify-center">
                        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    </td>
                  </tr>
                ) : filteredData.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-gray-400">
                      {searchTerm ? "Tidak ada hasil pencarian" : "Tidak ada data mahasiswa"}
                    </td>
                  </tr>
                ) : (
                  filteredData.map((mhs) => (
                    <tr key={mhs.id} className="hover:bg-gray-800/50 transition-colors">
                      <td className="px-6 py-4 text-white">{mhs.name}</td>
                      <td className="px-6 py-4 text-gray-300">{mhs.nim}</td>
                      <td className="px-6 py-4 text-gray-300">{mhs.jurusan}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-gray-800 rounded-lg text-sm text-white">
                          {mhs.ipk}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          mhs.isactive 
                            ? "bg-green-900/50 text-green-400 border border-green-800" 
                            : "bg-red-900/50 text-red-400 border border-red-800"
                        }`}>
                          {mhs.isactive ? "Aktif" : "Tidak Aktif"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => openEditModal(mhs)}
                            className="p-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors"
                            title="Edit"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() => openDeleteModal(mhs)}
                            className="p-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors"
                            title="Hapus"
                          >
                            <Trash2 size={18} />
                          </button>
                          <button
                            onClick={() => toggleStatus(mhs)}
                            className={`p-2 rounded-lg transition-colors ${
                              mhs.isactive 
                                ? "bg-yellow-600/20 text-yellow-400 hover:bg-yellow-600/30" 
                                : "bg-green-600/20 text-green-400 hover:bg-green-600/30"
                            }`}
                            title={mhs.isactive ? "Nonaktifkan" : "Aktifkan"}
                          >
                            {mhs.isactive ? <ToggleLeft size={18} /> : <ToggleRight size={18} />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedMahasiswa ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-2">Nama Lengkap</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          
          <div>
            <label className="block text-gray-300 mb-2">NIM</label>
            <input
              name="nim"
              value={form.nim}
              onChange={handleChange}
              placeholder="Masukkan NIM"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          
          <div>
            <label className="block text-gray-300 mb-2">Jurusan</label>
            <select
              name="jurusan"
              value={form.jurusan}
              onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              <option value="">Pilih Jurusan</option>
              <option value="Teknik Informatika">Teknik Informatika</option>
              <option value="Sistem Informasi">Sistem Informasi</option>
              <option value="Teknik Komputer">Teknik Komputer</option>
              <option value="Manajemen Informatika">Manajemen Informatika</option>
            </select>
          </div>
          
          <div>
            <label className="block text-gray-300 mb-2">IPK</label>
            <input
              name="ipk"
              type="number"
              step="0.01"
              min="0"
              max="4"
              value={form.ipk}
              onChange={handleChange}
              placeholder="Masukkan IPK"
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              name="isactive"
              checked={form.isactive}
              onChange={handleChange}
              className="w-5 h-5 bg-gray-900 border-gray-700 rounded text-blue-600 focus:ring-blue-500"
            />
            <label className="text-gray-300">Aktif</label>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setModalOpen(false)}
              className="px-6 py-3 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Batal
            </button>
            <button
              onClick={submit}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {selectedMahasiswa ? "Update" : "Simpan"}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Hapus Mahasiswa"
      >
        <div className="py-4">
          <p className="text-gray-300">
            Apakah Anda yakin ingin menghapus mahasiswa{" "}
            <span className="font-semibold text-white">{selectedMahasiswa?.name}</span>?
          </p>
          <p className="text-gray-500 text-sm mt-2">Tindakan ini tidak dapat dibatalkan.</p>
          
          <div className="flex justify-end space-x-3 mt-6">
            <button
              onClick={() => setDeleteModalOpen(false)}
              className="px-6 py-3 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Batal
            </button>
            <button
              onClick={handleDelete}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Hapus
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default MahasiswaList;