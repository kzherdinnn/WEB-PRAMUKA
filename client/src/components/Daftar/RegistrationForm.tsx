"use client";
import { useState } from "react";
import Step1DataDiri from "./steps/Step1DataDiri";
import Step2Pendidikan from "./steps/Step2Pendidikan";
import Step3Kepramukaan from "./steps/Step3Kepramukaan";
import Step4MinatBakat from "./steps/Step4MinatBakat";
import Step5OrangTua from "./steps/Step5OrangTua";
import Step6Kesehatan from "./steps/Step6Kesehatan";
import Step7Berkas from "./steps/Step7Berkas";
import ReviewStep from "./steps/ReviewStep";
import SuccessStep from "./steps/SuccessStep";
import { Icon } from "@iconify/react";

export type FormData = {
  // Step 1 - Data Diri
  namaLengkap: string;
  namaPanggilan: string;
  nisNisn: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: string;
  agama: string;
  alamat: string;
  noHp: string;
  email: string;
  // Step 2 - Data Pendidikan
  sekolah: string;
  kelas: string;
  jurusan: string;
  tahunMasuk: string;
  // Step 3 - Data Kepramukaan
  gudep: string;
  ambalan: string;
  namaAmbalan: string;
  tingkatan: string;
  riwayatKegiatan: string;
  prestasiPramuka: string;
  organisasiLain: string;
  // Step 4 - Minat & Bakat
  minat: string[];
  keahlianKhusus: string;
  alasanGabung: string;
  // Step 5 - Orang Tua
  namaAyah: string;
  namaIbu: string;
  noHpOrtu: string;
  pekerjaanOrtu: string;
  alamatOrtu: string;
  // Step 6 - Kesehatan
  golonganDarah: string;
  riwayatPenyakit: string;
  alergi: string;
  kondisiKhusus: string;
  // Step 7 - Berkas
  fotoDiri: File | null;
  kartuPelajar: File | null;
  suratIzinOrtu: File | null;
};

const INITIAL_DATA: FormData = {
  namaLengkap: "", namaPanggilan: "", nisNisn: "", tempatLahir: "",
  tanggalLahir: "", jenisKelamin: "", agama: "", alamat: "", noHp: "", email: "",
  sekolah: "", kelas: "", jurusan: "", tahunMasuk: "",
  gudep: "", ambalan: "", namaAmbalan: "", tingkatan: "", riwayatKegiatan: "",
  prestasiPramuka: "", organisasiLain: "",
  minat: [], keahlianKhusus: "", alasanGabung: "",
  namaAyah: "", namaIbu: "", noHpOrtu: "", pekerjaanOrtu: "", alamatOrtu: "",
  golonganDarah: "", riwayatPenyakit: "", alergi: "", kondisiKhusus: "",
  fotoDiri: null, kartuPelajar: null, suratIzinOrtu: null,
};

const STEPS = [
  { num: 1, label: "Data Diri", icon: "solar:user-bold" },
  { num: 2, label: "Pendidikan", icon: "solar:square-academic-cap-bold" },
  { num: 3, label: "Kepramukaan", icon: "solar:star-shine-bold" },
  { num: 4, label: "Minat & Bakat", icon: "solar:target-bold" },
  { num: 5, label: "Orang Tua", icon: "solar:users-group-two-rounded-bold" },
  { num: 6, label: "Kesehatan", icon: "solar:health-bold" },
  { num: 7, label: "Berkas", icon: "solar:clip-circle-bold" },
];

export default function RegistrationForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [isReview, setIsReview] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  function updateFields(fields: Partial<FormData>) {
    setFormData((prev) => ({ ...prev, ...fields }));
  }

  function next() {
    if (currentStep < 7) setCurrentStep((s) => s + 1);
    else setIsReview(true);
  }

  function back() {
    if (isReview) { setIsReview(false); return; }
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  }

  async function handleSubmit() {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setIsSuccess(true);
  }

  if (isSuccess) return <SuccessStep namaLengkap={formData.namaLengkap} />;

  return (
    <section className="lg:py-20 py-12 dark:bg-dark px-4">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md)">

        {/* Progress Bar */}
        {!isReview && (
          <div className="mb-10">
            {/* Step Numbers */}
            <div className="flex items-center justify-between relative">
              {/* Line behind */}
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-border dark:bg-dark_border z-0" />
              <div
                className="absolute top-5 left-0 h-0.5 bg-primary z-0 transition-all duration-500"
                style={{ width: `${((currentStep - 1) / 6) * 100}%` }}
              />
              {STEPS.map((s) => (
                <div key={s.num} className="flex flex-col items-center gap-2 z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${
                      s.num < currentStep
                        ? "bg-primary border-primary text-white"
                        : s.num === currentStep
                        ? "bg-primary border-primary text-white scale-110 shadow-lg shadow-primary/30"
                        : "bg-white dark:bg-dark border-border dark:border-dark_border text-muted"
                    }`}
                  >
                    {s.num < currentStep ? <Icon icon="solar:check-read-bold" className="text-sm" /> : s.num}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${s.num === currentStep ? "text-primary" : "text-muted dark:text-white/40"}`}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Card */}
        <div className="bg-white dark:bg-darkmode rounded-2xl border border-border dark:border-dark_border shadow-darkmd overflow-hidden">
          {/* Step Header */}
          {!isReview && (
            <div className="px-8 py-5 border-b border-border dark:border-dark_border bg-grey dark:bg-dark flex items-center gap-3">
              <span className="text-2xl text-primary"><Icon icon={STEPS[currentStep - 1].icon} /></span>
              <div>
                <p className="text-xs text-muted dark:text-white/50 font-medium">Langkah {currentStep} dari 7</p>
                <h3 className="text-lg font-semibold text-midnight_text dark:text-white">{STEPS[currentStep - 1].label}</h3>
              </div>
            </div>
          )}

          <div className="p-8">
            {isReview ? (
              <ReviewStep
                formData={formData}
                onBack={back}
                onSubmit={handleSubmit}
              />
            ) : currentStep === 1 ? (
              <Step1DataDiri data={formData} updateFields={updateFields} onNext={next} />
            ) : currentStep === 2 ? (
              <Step2Pendidikan data={formData} updateFields={updateFields} onNext={next} onBack={back} />
            ) : currentStep === 3 ? (
              <Step3Kepramukaan data={formData} updateFields={updateFields} onNext={next} onBack={back} />
            ) : currentStep === 4 ? (
              <Step4MinatBakat data={formData} updateFields={updateFields} onNext={next} onBack={back} />
            ) : currentStep === 5 ? (
              <Step5OrangTua data={formData} updateFields={updateFields} onNext={next} onBack={back} />
            ) : currentStep === 6 ? (
              <Step6Kesehatan data={formData} updateFields={updateFields} onNext={next} onBack={back} />
            ) : (
              <Step7Berkas data={formData} updateFields={updateFields} onNext={next} onBack={back} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
