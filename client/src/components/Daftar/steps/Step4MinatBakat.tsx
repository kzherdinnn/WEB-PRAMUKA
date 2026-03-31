import { FormData } from "../RegistrationForm";
import { Field, Textarea, NavButtons } from "./FormFields";

interface Props {
  data: FormData;
  updateFields: (f: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const MINAT_OPTIONS = [
  "Kepemimpinan", "Survival & Alam Bebas", "Seni Budaya", "Olahraga",
  "Teknologi & IT", "Fotografi & Videografi", "Pertolongan Pertama (P3K)",
  "Panjat Tebing", "Memasak", "Musik", "Kerajinan Tangan", "Lingkungan Hidup",
];

export default function Step4MinatBakat({ data, updateFields, onNext, onBack }: Props) {
  function toggleMinat(item: string) {
    const current = data.minat;
    if (current.includes(item)) {
      updateFields({ minat: current.filter((m) => m !== item) });
    } else {
      updateFields({ minat: [...current, item] });
    }
  }

  function validate() {
    if (!data.alasanGabung) {
      alert("Harap isi alasan bergabung.");
      return;
    }
    onNext();
  }

  return (
    <div>
      <p className="text-sm text-muted dark:text-white/50 mb-6">Ceritakan minat, bakat, dan motivasi kamu bergabung di Pramuka.</p>

      <Field label="Minat / Bidang yang Diminati" hint="Pilih satu atau lebih bidang yang kamu minati">
        <div className="flex flex-wrap gap-2 mt-1">
          {MINAT_OPTIONS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => toggleMinat(item)}
              className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all duration-200 ${
                data.minat.includes(item)
                  ? "bg-primary border-primary text-white shadow-sm shadow-primary/30"
                  : "border-border dark:border-dark_border text-midnight_text dark:text-white/70 hover:border-primary/50 hover:text-primary"
              }`}
            >
              {data.minat.includes(item) ? "✓ " : ""}{item}
            </button>
          ))}
        </div>
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
        <Field label="Keahlian Khusus" hint="Kemampuan khusus yang kamu miliki">
          <Textarea
            placeholder="Contoh: bisa desain grafis, bermain gitar, memasak, dll..."
            value={data.keahlianKhusus}
            onChange={(e) => updateFields({ keahlianKhusus: e.target.value })}
          />
        </Field>
        <Field label="Alasan Bergabung" required>
          <Textarea
            placeholder="Mengapa kamu ingin bergabung di Pramuka Penegak?"
            value={data.alasanGabung}
            onChange={(e) => updateFields({ alasanGabung: e.target.value })}
          />
        </Field>
      </div>

      <NavButtons onBack={onBack} onNext={validate} nextLabel="Lanjutkan ke Data Orang Tua →" />
    </div>
  );
}
