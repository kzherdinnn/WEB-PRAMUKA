import { Schema, model, Document } from "mongoose";

export interface IBerita extends Document {
  judul: string;
  slug: string;
  isi: string;
  thumbnail?: string;
  createdAt: Date;
}

const beritaSchema = new Schema<IBerita>({
  judul:     { type: String, required: true },
  slug:      { type: String, required: true, unique: true },
  isi:       { type: String, required: true },
  thumbnail: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const Berita = model<IBerita>("Berita", beritaSchema);
