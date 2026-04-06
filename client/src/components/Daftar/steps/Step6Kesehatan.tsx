import { FormData } from "../RegistrationForm";
import { Field, Select, Textarea, NavButtons } from "./FormFields";
import { Icon } from "@iconify/react";

interface Props {
  data: FormData;
  updateFields: (f: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step6Kesehatan({ data, updateFields, onNext, onBack }: Props) {
  return (
    <div>
      <p className="text-sm text-muted dark:text-white/50 mb-6">
        Data kesehatan ini bersifat rahasia dan hanya digunakan untuk keperluan keselamatan selama kegiatan.
      </p>

      <div className="p-4 mb-5 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/20">
        <p className="text-xs text-amber-700 dark:text-amber-400">
          <Icon icon="solar:danger-triangle-bold" className="inline mr-1" /> Isi dengan jujur. Data kesehatan ini membantu kami memberikan pertolongan pertama yang tepat saat kegiatan berlangsung.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Golongan Darah">
          <Select value={data.golonganDarah} onChange={(e) => updateFields({ golonganDarah: e.target.value })}>
            <option value="">— Pilih / Tidak Tahu —</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="AB">AB</option>
            <option value="O">O</option>
          </Select>
        </Field>
        <Field label="Riwayat Penyakit" hint="Penyakit bawaan / kronis yang perlu diketahui">
          <Textarea
            placeholder="Contoh: asma, diabetes, epilepsi (isi 'Tidak ada' jika sehat)"
            value={data.riwayatPenyakit}
            onChange={(e) => updateFields({ riwayatPenyakit: e.target.value })}
          />
        </Field>
        <Field label="Alergi" hint="Alergi obat, makanan, atau lingkungan">
          <Textarea
            placeholder="Contoh: alergi debu, penisilin (isi 'Tidak ada' jika tidak ada)"
            value={data.alergi}
            onChange={(e) => updateFields({ alergi: e.target.value })}
          />
        </Field>
        <Field label="Kondisi Khusus Lainnya">
          <Textarea
            placeholder="Kondisi fisik lain yang perlu diketahui panitia..."
            value={data.kondisiKhusus}
            onChange={(e) => updateFields({ kondisiKhusus: e.target.value })}
          />
        </Field>
      </div>
      <NavButtons onBack={onBack} onNext={onNext} nextLabel="Lanjutkan ke Upload Berkas →" />
    </div>
  );
}
