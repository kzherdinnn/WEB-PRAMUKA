"use client";
import { FormData } from "../RegistrationForm";
import { Field, NavButtons } from "./FormFields";
import { useRef } from "react";
import { Icon } from "@iconify/react";

interface Props {
  data: FormData;
  updateFields: (f: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

interface FileUploadProps {
  label: string;
  required?: boolean;
  hint: string;
  file: File | null;
  accept?: string;
  onChange: (file: File | null) => void;
}

function FileUpload({ label, required, hint, file, accept = "image/*,application/pdf", onChange }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Field label={label} required={required} hint={hint}>
      <div
        className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
          file
            ? "border-primary bg-primary/5 dark:bg-primary/10"
            : "border-border dark:border-dark_border hover:border-primary/50 bg-grey dark:bg-dark"
        }`}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => onChange(e.target.files?.[0] ?? null)}
        />
        {file ? (
          <div>
            <span className="text-2xl block mb-1 text-primary"><Icon icon="solar:check-circle-bold" /></span>
            <p className="text-sm font-medium text-primary">{file.name}</p>
            <p className="text-xs text-muted dark:text-white/40 mt-1">
              {(file.size / 1024).toFixed(0)} KB · Klik untuk ganti
            </p>
          </div>
        ) : (
          <div>
            <span className="text-3xl block mb-2 text-muted"><Icon icon="solar:clip-circle-bold" /></span>
            <p className="text-sm font-medium text-midnight_text dark:text-white">Klik untuk unggah</p>
            <p className="text-xs text-muted dark:text-white/40 mt-1">JPG, PNG, atau PDF · Maks. 5 MB</p>
          </div>
        )}
      </div>
    </Field>
  );
}

export default function Step7Berkas({ data, updateFields, onNext, onBack }: Props) {
  function validate() {
    if (!data.fotoDiri || !data.kartuPelajar || !data.suratIzinOrtu) {
      alert("Harap upload semua berkas yang diperlukan (*).");
      return;
    }
    onNext();
  }

  return (
    <div>
      <p className="text-sm text-muted dark:text-white/50 mb-2">Upload berkas persyaratan pendaftaran anggota Pramuka.</p>
      <div className="p-4 mb-6 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/20">
        <p className="text-xs text-blue-700 dark:text-blue-400">
          <Icon icon="solar:pin-bold" className="inline text-primary mr-1" /> Pastikan foto/scan jelas dan terbaca. Ukuran file maksimal 5 MB per berkas. Format yang diterima: JPG, PNG, atau PDF.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <FileUpload
          label="Foto Diri"
          required
          hint="Foto terbaru formal, wajah terlihat jelas"
          file={data.fotoDiri}
          accept="image/*"
          onChange={(f) => updateFields({ fotoDiri: f })}
        />
        <FileUpload
          label="Kartu Pelajar / Identitas"
          required
          hint="Kartu pelajar atau KTP yang masih berlaku"
          file={data.kartuPelajar}
          onChange={(f) => updateFields({ kartuPelajar: f })}
        />
        <FileUpload
          label="Surat Izin Orang Tua"
          required
          hint="Surat izin bermaterai atau tanda tangan orang tua"
          file={data.suratIzinOrtu}
          onChange={(f) => updateFields({ suratIzinOrtu: f })}
        />
      </div>

      <NavButtons onBack={onBack} onNext={validate} nextLabel="Review & Kirim Pendaftaran →" />
    </div>
  );
}
