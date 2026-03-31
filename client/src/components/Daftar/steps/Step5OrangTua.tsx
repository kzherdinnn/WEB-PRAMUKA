import { FormData } from "../RegistrationForm";
import { Field, Input, Textarea, NavButtons } from "./FormFields";

interface Props {
  data: FormData;
  updateFields: (f: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step5OrangTua({ data, updateFields, onNext, onBack }: Props) {
  function validate() {
    if (!data.namaAyah && !data.namaIbu) {
      alert("Harap isi minimal nama ayah atau nama ibu.");
      return;
    }
    onNext();
  }

  return (
    <div>
      <p className="text-sm text-muted dark:text-white/50 mb-6">Data orang tua / wali yang bisa dihubungi.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Nama Ayah">
          <Input
            placeholder="Nama lengkap ayah"
            value={data.namaAyah}
            onChange={(e) => updateFields({ namaAyah: e.target.value })}
          />
        </Field>
        <Field label="Nama Ibu">
          <Input
            placeholder="Nama lengkap ibu"
            value={data.namaIbu}
            onChange={(e) => updateFields({ namaIbu: e.target.value })}
          />
        </Field>
        <Field label="Nomor HP Orang Tua" hint="Nomor yang aktif dan bisa dihubungi">
          <Input
            placeholder="08xxxxxxxxxx"
            value={data.noHpOrtu}
            onChange={(e) => updateFields({ noHpOrtu: e.target.value })}
          />
        </Field>
        <Field label="Pekerjaan Orang Tua">
          <Input
            placeholder="Pekerjaan ayah / ibu"
            value={data.pekerjaanOrtu}
            onChange={(e) => updateFields({ pekerjaanOrtu: e.target.value })}
          />
        </Field>
        <Field label="Alamat Orang Tua" hint="Isi jika berbeda dengan alamat kamu">
          <Textarea
            placeholder="Jika sama dengan alamat kamu, bisa dikosongi"
            value={data.alamatOrtu}
            onChange={(e) => updateFields({ alamatOrtu: e.target.value })}
          />
        </Field>
      </div>
      <NavButtons onBack={onBack} onNext={validate} nextLabel="Lanjutkan ke Data Kesehatan →" />
    </div>
  );
}
