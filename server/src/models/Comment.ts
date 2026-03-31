import { Schema, model, Document } from "mongoose";

export interface IComment extends Document {
  beritaId: Schema.Types.ObjectId;
  userId: string;
  userName: string;
  userPhoto?: string;
  isi: string;
  parentId?: Schema.Types.ObjectId | null;
  createdAt: Date;
}

const commentSchema = new Schema<IComment>({
  beritaId:  { type: Schema.Types.ObjectId, ref: 'Berita', required: true },
  userId:    { type: String, required: true },  // Clerk user ID
  userName:  { type: String, required: true },
  userPhoto: { type: String },
  isi:       { type: String, required: true },
  parentId:  { type: Schema.Types.ObjectId, ref: 'Comment', default: null },
  createdAt: { type: Date, default: Date.now },
});

export const Comment = model<IComment>("Comment", commentSchema);
