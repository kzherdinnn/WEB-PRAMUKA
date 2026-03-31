import { FormData } from "../RegistrationForm";
import { Field, Input, Select, Textarea, NavButtons } from "./FormFields";

interface Props {
  data: FormData;
  updateFields: (f: Partial<FormData>) => void;
  onNext: () => void;
}

export default function Step1DataDiri({ data, updateFields, onNext }: Props) {
  function validate() {
    if (!data.namaLengkap || !data.tanggalLahir || !data.jenisKelamin || !data.agama || !data.alamat || !data.noHp || !data.email) {
      alert("Harap lengkapi semua field yang wajib diisi (*)");
      return;
    }
    onNext();
  }

  return (
    <div>
      <p className="text-sm text-muted dark:text-white/50 mb-6">Isi data diri kamu dengan lengkap dan benar sesuai dokumen resmi.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Nama Lengkap" required>
          <Input
            placeholder="Nama sesuai ijazah/rapor"
            value={data.namaLengkap}
            onChange={(e) => updateFields({ namaLengkap: e.target.value })}
          />
        </Field>
        <Field label="Nama Panggilan">
          <Input
            placeholder="Nama panggilan sehari-hari"
            value={data.namaPanggilan}
            onChange={(e) => updateFields({ namaPanggilan: e.target.value })}
          />
        </Field>
        <Field label="NIS / NISN">
          <Input
            placeholder="Nomor Induk Siswa"
            value={data.nisNisn}
            onChange={(e) => updateFields({ nisNisn: e.target.value })}
          />
        </Field>
        <Field label="Jenis Kelamin" required>
          <Select value={data.jenisKelamin} onChange={(e) => updateFields({ jenisKelamin: e.target.value })}>
            <option value="">— Pilih —</option>
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </Select>
        </Field>
        <Field label="Tempat Lahir">
          <Input
            placeholder="Kota tempat lahir"
            value={data.tempatLahir}
            onChange={(e) => updateFields({ tempatLahir: e.target.value })}
          />
        </Field>
        <Field label="Tanggal Lahir" required>
          <Input
            type="date"
            value={data.tanggalLahir}
            onChange={(e) => updateFields({ tanggalLahir: e.target.value })}
          />
        </Field>
        <Field label="Agama" required>
          <Select value={data.agama} onChange={(e) => updateFields({ agama: e.target.value })}>
            <option value="">— Pilih —</option>
            {["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"].map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </Select>
        </Field>
        <Field label="Nomor HP" required hint="Gunakan nomor aktif WhatsApp">
          <Input
            placeholder="08xxxxxxxxxx"
            value={data.noHp}
            onChange={(e) => updateFields({ noHp: e.target.value })}
          />
        </Field>
        <Field label="Email" required className="md:col-span-2">
          <Input
            type="email"
            placeholder="nama@email.com"
            value={data.email}
            onChange={(e) => updateFields({ email: e.target.value })}
            className="md:col-span-2"
          />
        </Field>
        <Field label="Alamat Lengkap" required>
          <Textarea
            placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota"
            value={data.alamat}
            onChange={(e) => updateFields({ alamat: e.target.value })}
            rows={3}
          />
        </Field>
      </div>
      <NavButtons onNext={validate} nextLabel="Lanjutkan ke Data Pendidikan →" />
    </div>
  );
}
