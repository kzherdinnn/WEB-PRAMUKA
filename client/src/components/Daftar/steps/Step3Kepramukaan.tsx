import { FormData } from "../RegistrationForm";
import { Field, Input, Select, Textarea, NavButtons } from "./FormFields";

interface Props {
  data: FormData;
  updateFields: (f: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step3Kepramukaan({ data, updateFields, onNext, onBack }: Props) {
  return (
    <div>
      <p className="text-sm text-muted dark:text-white/50 mb-6">Isi riwayat kepramukaan kamu. Jika belum pernah, isi sesuai kondisi saat ini.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="Nomor Gudep">
          <Input
            placeholder="Contoh: 01.001"
            value={data.gudep}
            onChange={(e) => updateFields({ gudep: e.target.value })}
          />
        </Field>
        <Field label="Ambalan">
          <Select value={data.ambalan} onChange={(e) => updateFields({ ambalan: e.target.value })}>
            <option value="">— Pilih Ambalan —</option>
            <option value="Putra">Putra</option>
            <option value="Putri">Putri</option>
          </Select>
        </Field>
        <Field label="Nama Ambalan">
          <Input
            placeholder="Nama ambalan di gudep kamu"
            value={data.namaAmbalan}
            onChange={(e) => updateFields({ namaAmbalan: e.target.value })}
          />
        </Field>
        <Field label="Tingkatan Penegak">
          <Select value={data.tingkatan} onChange={(e) => updateFields({ tingkatan: e.target.value })}>
            <option value="">— Pilih Tingkatan —</option>
            <option value="Belum ada">Belum ada / Baru bergabung</option>
            <option value="Penegak Bantara">Penegak Bantara</option>
            <option value="Penegak Laksana">Penegak Laksana</option>
          </Select>
        </Field>
        <Field label="Riwayat Kegiatan Pramuka" hint="Kegiatan yang pernah diikuti: jambore, perkemahan, lomba, dll">
          <Textarea
            placeholder="Ceritakan kegiatan Pramuka yang pernah kamu ikuti..."
            value={data.riwayatKegiatan}
            onChange={(e) => updateFields({ riwayatKegiatan: e.target.value })}
          />
        </Field>
        <Field label="Prestasi Pramuka" hint="Penghargaan atau pencapaian dalam Pramuka">
          <Textarea
            placeholder="Juara lomba, TKK yang dimiliki, dll..."
            value={data.prestasiPramuka}
            onChange={(e) => updateFields({ prestasiPramuka: e.target.value })}
          />
        </Field>
        <Field label="Organisasi Lain" hint="Selain Pramuka, organisasi apa yang kamu ikuti?">
          <Input
            placeholder="OSIS, PMR, dll (opsional)"
            value={data.organisasiLain}
            onChange={(e) => updateFields({ organisasiLain: e.target.value })}
          />
        </Field>
      </div>
      <NavButtons onBack={onBack} onNext={onNext} nextLabel="Lanjutkan ke Minat & Bakat →" />
    </div>
  );
}
