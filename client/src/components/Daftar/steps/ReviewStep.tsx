"use client";
import { FormData } from "../RegistrationForm";
import { useState } from "react";
import { Icon } from "@iconify/react";

interface Props {
  formData: FormData;
  onBack: () => void;
  onSubmit: () => Promise<void>;
}

interface SectionProps {
  title: string;
  icon: string; // now an Iconify icon name
  rows: { label: string; value: string }[];
}

function ReviewSection({ title, icon, rows }: SectionProps) {
  return (
    <div className="mb-5 rounded-xl border border-border dark:border-dark_border overflow-hidden">
      <div className="px-5 py-3 bg-grey dark:bg-dark flex items-center gap-2 border-b border-border dark:border-dark_border">
        <span className="text-primary"><Icon icon={icon} className="text-lg" /></span>
        <h5 className="text-sm font-semibold text-midnight_text dark:text-white">{title}</h5>
      </div>
      <div className="divide-y divide-border dark:divide-dark_border">
        {rows.filter(r => r.value).map((row, i) => (
          <div key={i} className="grid grid-cols-5 gap-2 px-5 py-3">
            <span className="col-span-2 text-xs text-muted dark:text-white/50 font-medium">{row.label}</span>
            <span className="col-span-3 text-xs text-midnight_text dark:text-white">{row.value || "—"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ReviewStep({ formData, onBack, onSubmit }: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit() {
    setIsSubmitting(true);
    await onSubmit();
    setIsSubmitting(false);
  }

  return (
    <div>
      <div className="px-6 py-5 mb-6 rounded-xl border border-primary/30 bg-primary/5 dark:bg-primary/10 flex items-start gap-3">
        <span className="text-2xl text-primary"><Icon icon="solar:magnifer-bold" /></span>
        <div>
          <h3 className="font-semibold text-base text-midnight_text dark:text-white mb-1">Review Data Pendaftaran</h3>
          <p className="text-xs text-muted dark:text-white/50">
            Periksa kembali semua data di bawah sebelum mengirimkan pendaftaran. Klik "Kembali" untuk mengubah.
          </p>
        </div>
      </div>

      <ReviewSection
        title="Data Diri"
        icon="solar:user-bold"
        rows={[
          { label: "Nama Lengkap", value: formData.namaLengkap },
          { label: "Nama Panggilan", value: formData.namaPanggilan },
          { label: "NIS / NISN", value: formData.nisNisn },
          { label: "Jenis Kelamin", value: formData.jenisKelamin },
          { label: "Tempat Lahir", value: formData.tempatLahir },
          { label: "Tanggal Lahir", value: formData.tanggalLahir },
          { label: "Agama", value: formData.agama },
          { label: "Nomor HP", value: formData.noHp },
          { label: "Email", value: formData.email },
          { label: "Alamat", value: formData.alamat },
        ]}
      />
      <ReviewSection
        title="Data Pendidikan"
        icon="solar:square-academic-cap-bold"
        rows={[
          { label: "Sekolah", value: formData.sekolah },
          { label: "Kelas", value: formData.kelas },
          { label: "Jurusan", value: formData.jurusan },
          { label: "Tahun Masuk", value: formData.tahunMasuk },
        ]}
      />
      <ReviewSection
        title="Data Kepramukaan"
        icon="solar:star-shine-bold"
        rows={[
          { label: "Gudep", value: formData.gudep },
          { label: "Ambalan", value: formData.ambalan },
          { label: "Nama Ambalan", value: formData.namaAmbalan },
          { label: "Tingkatan", value: formData.tingkatan },
          { label: "Riwayat Kegiatan", value: formData.riwayatKegiatan },
          { label: "Prestasi", value: formData.prestasiPramuka },
        ]}
      />
      <ReviewSection
        title="Minat & Bakat"
        icon="solar:target-bold"
        rows={[
          { label: "Minat", value: formData.minat.join(", ") },
          { label: "Keahlian Khusus", value: formData.keahlianKhusus },
          { label: "Alasan Bergabung", value: formData.alasanGabung },
        ]}
      />
      <ReviewSection
        title="Data Orang Tua"
        icon="solar:users-group-two-rounded-bold"
        rows={[
          { label: "Nama Ayah", value: formData.namaAyah },
          { label: "Nama Ibu", value: formData.namaIbu },
          { label: "No. HP Ortu", value: formData.noHpOrtu },
          { label: "Pekerjaan Ortu", value: formData.pekerjaanOrtu },
          { label: "Alamat Ortu", value: formData.alamatOrtu },
        ]}
      />
      <ReviewSection
        title="Data Kesehatan"
        icon="solar:health-bold"
        rows={[
          { label: "Golongan Darah", value: formData.golonganDarah },
          { label: "Riwayat Penyakit", value: formData.riwayatPenyakit },
          { label: "Alergi", value: formData.alergi },
          { label: "Kondisi Khusus", value: formData.kondisiKhusus },
        ]}
      />

      {/* Berkas */}
      <div className="mb-5 rounded-xl border border-border dark:border-dark_border overflow-hidden">
        <div className="px-5 py-3 bg-grey dark:bg-dark flex items-center gap-2 border-b border-border dark:border-dark_border">
          <span className="text-primary"><Icon icon="solar:clip-circle-bold" className="text-lg" /></span>
          <h5 className="text-sm font-semibold text-midnight_text dark:text-white">Berkas Dokumen</h5>
        </div>
        <div className="divide-y divide-border dark:divide-dark_border">
          {[
            { label: "Foto Diri", file: formData.fotoDiri },
            { label: "Kartu Pelajar", file: formData.kartuPelajar },
            { label: "Surat Izin Ortu", file: formData.suratIzinOrtu },
          ].map((item, i) => (
            <div key={i} className="grid grid-cols-5 gap-2 px-5 py-3">
              <span className="col-span-2 text-xs text-muted dark:text-white/50 font-medium">{item.label}</span>
              <span className={`col-span-3 text-xs ${item.file ? "text-primary font-medium" : "text-error"}`}>
                {item.file ? <><Icon icon="solar:check-circle-bold" className="inline text-primary mr-1" />{item.file.name}</> : <><Icon icon="solar:close-circle-bold" className="inline text-error mr-1" />Belum diupload</>}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Agreement */}
      <div className="p-4 rounded-xl border border-border dark:border-dark_border bg-grey dark:bg-dark mb-6">
        <p className="text-xs text-muted dark:text-white/50 leading-relaxed">
          Dengan mengklik "Kirim Pendaftaran", saya menyatakan bahwa semua data yang saya isi adalah benar dan dapat dipertanggungjawabkan.
          Saya bersedia mengikuti proses verifikasi oleh admin dan mematuhi peraturan organisasi Pramuka Penegak.
        </p>
      </div>

      <div className="flex justify-between items-center pt-2">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 rounded-lg border border-border dark:border-dark_border text-midnight_text dark:text-white text-sm font-medium hover:bg-grey dark:hover:bg-dark transition-colors"
        >
          ← Kembali Edit
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="px-8 py-3.5 rounded-lg bg-primary text-white text-sm font-bold hover:bg-darkprimary transition-colors disabled:opacity-60 flex items-center gap-2"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Mengirim...
            </>
          ) : <><Icon icon="solar:rocket-bold" className="inline" /> Kirim Pendaftaran</>}
        </button>
      </div>
    </div>
  );
}
