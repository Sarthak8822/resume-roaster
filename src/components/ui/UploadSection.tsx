'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Upload, X, FileText } from 'lucide-react';

interface Props {
  onRoast: (file: File) => void;
}

export function UploadSection({ onRoast }: Props) {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
    },
    maxSize: 10 * 1024 * 1024,
    multiple: false,
    onDropRejected: (files) => {
      const err = files[0]?.errors[0];
      if (err?.code === 'file-too-large') toast.error('File too large. Max 10 MB.');
      else toast.error('Please upload a PDF, DOCX, or TXT file.');
    },
  });

  return (
    <section className="max-w-2xl mx-auto px-6 mb-20">
      <p className="text-center font-mono text-[10px] tracking-[3px] text-ash-400 uppercase mb-5">
        Step 1 — Drop Your Resume
      </p>

      {/* Drop zone */}
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-3xl p-14 text-center cursor-pointer transition-all duration-300 overflow-hidden
          ${isDragActive
            ? 'border-fire bg-fire/10 -translate-y-1'
            : 'border-fire/40 bg-ash-800 hover:border-fire hover:bg-fire/5 hover:-translate-y-1'
          }`}
      >
        {/* Radial glow top */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% -5%, rgba(255,69,0,0.12) 0%, transparent 65%)' }}
        />

        <input {...getInputProps()} />

        <motion.div
          animate={{ y: isDragActive ? -6 : 0 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Upload className="mx-auto mb-5 text-fire" size={48} strokeWidth={1.5} />
          <h2 className="text-2xl font-display font-bold mb-2">
            {isDragActive ? 'Drop it like it\'s hot 🔥' : 'Drop your resume here'}
          </h2>
          <p className="font-mono text-[13px] text-ash-200 mb-7">
            PDF, DOCX, or TXT · Max 10 MB · We judge everything
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-2 bg-fire text-white font-display font-bold text-[14px] px-6 py-3 rounded-xl hover:bg-fire-light active:scale-95 transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            Choose File
          </button>
        </motion.div>
      </div>

      {/* File pill */}
      {file && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 bg-ash-700 border border-white/[0.07] rounded-2xl px-5 py-4 mt-4"
        >
          <div className="w-11 h-11 rounded-xl bg-fire/15 flex items-center justify-center flex-shrink-0">
            <FileText className="text-fire" size={22} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-semibold text-[14px] truncate">{file.name}</p>
            <p className="font-mono text-[11px] text-ash-200 mt-0.5">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <button
            onClick={() => setFile(null)}
            className="text-ash-400 hover:text-fire transition-colors p-1"
          >
            <X size={20} />
          </button>
        </motion.div>
      )}

      {/* Roast button */}
      <motion.button
        whileHover={file ? { y: -3, boxShadow: '0 12px 40px rgba(255,69,0,0.45)' } : {}}
        whileTap={file ? { scale: 0.97 } : {}}
        disabled={!file}
        onClick={() => file && onRoast(file)}
        className="btn-fire w-full mt-5 py-5 text-[19px] tracking-tight flex items-center justify-center gap-3 relative overflow-hidden"
      >
        <span>🔥</span> Roast My Resume
      </motion.button>
    </section>
  );
}
