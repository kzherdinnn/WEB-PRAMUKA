import { Schema, model, Document } from "mongoose";

export interface IBookmark extends Document {
  userId: string;
  beritaId: Schema.Types.ObjectId;
  createdAt: Date;
}

const bookmarkSchema = new Schema<IBookmark>({
  userId:    { type: String, required: true },  // Clerk user ID
  beritaId:  { type: Schema.Types.ObjectId, ref: 'Berita', required: true },
  createdAt: { type: Date, default: Date.now },
});

export const Bookmark = model<IBookmark>("Bookmark", bookmarkSchema);
