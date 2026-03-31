import { FormData } from "../RegistrationForm";
import { Field, Input, Select, NavButtons } from "./FormFields";

interface Props {
  data: FormData;
  updateFields: (f: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step2Pendidikan({ data, updateFields, onNext, onBack }: Props) {
  function validate() {
    if (!data.sekolah || !data.kelas) {
      alert("Harap isi nama sekolah dan kelas.");
      return;
    }
    onNext();
  }

  const kelasList = ["X", "XI", "XII", "Alumni"];
  const jurusanList = ["IPA / MIPA", "IPS", "Bahasa", "Teknik Komputer & Jaringan", "Teknik Otomotif", "Akuntansi", "Keperawatan", "Lainnya"];

  return (
    <div>
      <p className="text-sm text-muted dark:text-white/50 mb-6">Isi informasi pendidikan kamu saat ini.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Nama Sekolah" required>
          <Input
            placeholder="Nama sekolah / instansi"
            value={data.sekolah}
            onChange={(e) => updateFields({ sekolah: e.target.value })}
          />
        </Field>
        <Field label="Tahun Masuk">
          <Input
            placeholder="Contoh: 2023"
            value={data.tahunMasuk}
            onChange={(e) => updateFields({ tahunMasuk: e.target.value })}
            maxLength={4}
          />
        </Field>
        <Field label="Kelas" required>
          <Select value={data.kelas} onChange={(e) => updateFields({ kelas: e.target.value })}>
            <option value="">— Pilih Kelas —</option>
            {kelasList.map((k) => <option key={k} value={k}>{k}</option>)}
          </Select>
        </Field>
        <Field label="Jurusan / Program Keahlian">
          <Select value={data.jurusan} onChange={(e) => updateFields({ jurusan: e.target.value })}>
            <option value="">— Pilih Jurusan —</option>
            {jurusanList.map((j) => <option key={j} value={j}>{j}</option>)}
          </Select>
        </Field>
      </div>
      <NavButtons onBack={onBack} onNext={validate} nextLabel="Lanjutkan ke Data Kepramukaan →" />
    </div>
  );
}
