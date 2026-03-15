import { X } from "lucide-react";

function Modal({ isOpen, onClose, title, children }) {
  // Guard clause: Jika isOpen false, jangan render apapun
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop / Overlay */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Content */}
      <div className="relative bg-gray-800 rounded-2xl w-full max-w-lg shadow-2xl border border-gray-700 transform transition-all overflow-hidden">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"
            >
              <X size={24} />
            </button>
          </div>

          {/* Body - Di sinilah Form dari MahasiswaList akan dirender */}
          <div className="text-gray-200">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;