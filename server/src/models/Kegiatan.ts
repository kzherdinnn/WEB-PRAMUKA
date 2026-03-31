import { Schema, model, Document } from "mongoose";

export interface IKegiatan extends Document {
  nama: string;
  deskripsi: string;
  tanggal: Date;
  fotoUrl?: string;
  status: "upcoming" | "done";
  peserta: { memberId: Schema.Types.ObjectId; hadir: boolean }[];
  createdAt: Date;
}

const kegiatanSchema = new Schema<IKegiatan>({
  nama:      { type: String, required: true },
  deskripsi: { type: String, required: true },
  tanggal:   { type: Date, required: true },
  fotoUrl:   { type: String },
  status:    { type: String, enum: ['upcoming', 'done'], default: 'upcoming' },
  peserta:   [{ memberId: { type: Schema.Types.ObjectId, ref: 'Member' }, hadir: { type: Boolean, default: false } }],
  createdAt: { type: Date, default: Date.now },
});

export const Kegiatan = model<IKegiatan>("Kegiatan", kegiatanSchema);
