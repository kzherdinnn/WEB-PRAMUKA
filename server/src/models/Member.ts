import { Schema, model, Document } from "mongoose";

export interface IMember extends Document {
  clerkUserId?: string;
  namaLengkap: string;
  namaPanggilan?: string;
  nisNisn?: string;
  tempatLahir?: string;
  tanggalLahir?: Date;
  jenisKelamin?: "Laki-laki" | "Perempuan";
  agama?: string;
  alamat?: string;
  noHp?: string;
  email: string;
  
  sekolah?: string;
  kelas?: string;
  jurusan?: string;
  tahunMasuk?: string;

  gudep?: string;
  ambalan?: "Putra" | "Putri";
  namaAmbalan?: string;
  tingkatan?: "Penegak Bantara" | "Penegak Laksana" | "Belum ada";
  riwayatKegiatan?: string;
  prestasiPramuka?: string;
  organisasiLain?: string;

  minat?: string[];
  keahlianKhusus?: string;
  alasanGabung?: string;

  namaAyah?: string;
  namaIbu?: string;
  noHpOrtu?: string;
  pekerjaanOrtu?: string;
  alamatOrtu?: string;

  golonganDarah?: "A" | "B" | "AB" | "O";
  riwayatPenyakit?: string;
  alergi?: string;
  kondisiKhusus?: string;

  fotoDiri?: string;
  kartuPelajar?: string;
  suratIzinOrtu?: string;

  role: "ADMIN" | "ANGGOTA" | "USER";
  status: "PENDING" | "ACTIVE" | "REJECTED";
  tanggalDaftar: Date;
}

const memberSchema = new Schema<IMember>({
  clerkUserId: { type: String, unique: true, sparse: true },

  // 1. Data Diri
  namaLengkap:    { type: String, required: true },
  namaPanggilan:  { type: String },
  nisNisn:        { type: String },
  tempatLahir:    { type: String },
  tanggalLahir:   { type: Date },
  jenisKelamin:   { type: String, enum: ['Laki-laki', 'Perempuan'] },
  agama:          { type: String },
  alamat:         { type: String },
  noHp:           { type: String },
  email:          { type: String, required: true, unique: true },

  // 2. Data Pendidikan
  sekolah:     { type: String },
  kelas:       { type: String },
  jurusan:     { type: String },
  tahunMasuk:  { type: String },

  // 3. Data Kepramukaan
  gudep:            { type: String },
  ambalan:          { type: String, enum: ['Putra', 'Putri'] },
  namaAmbalan:      { type: String },
  tingkatan:        { type: String, enum: ['Penegak Bantara', 'Penegak Laksana', 'Belum ada'] },
  riwayatKegiatan:  { type: String },
  prestasiPramuka:  { type: String },
  organisasiLain:   { type: String },

  // 4. Minat & Bakat
  minat:           [{ type: String }],
  keahlianKhusus:  { type: String },
  alasanGabung:    { type: String },

  // 5. Data Orang Tua
  namaAyah:        { type: String },
  namaIbu:         { type: String },
  noHpOrtu:        { type: String },
  pekerjaanOrtu:   { type: String },
  alamatOrtu:      { type: String },

  // 6. Data Kesehatan
  golonganDarah:   { type: String, enum: ['A', 'B', 'AB', 'O'] },
  riwayatPenyakit: { type: String },
  alergi:          { type: String },
  kondisiKhusus:   { type: String },

  // 7. Berkas (URL dari ImageKit)
  fotoDiri:        { type: String },
  kartuPelajar:    { type: String },
  suratIzinOrtu:   { type: String },

  // System
  role:          { type: String, enum: ['ADMIN', 'ANGGOTA', 'USER'], default: 'USER' },
  status:        { type: String, enum: ['PENDING', 'ACTIVE', 'REJECTED'], default: 'PENDING' },
  tanggalDaftar: { type: Date, default: Date.now },
});

export const Member = model<IMember>("Member", memberSchema);
