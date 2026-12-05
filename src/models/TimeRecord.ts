import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const timeRecordSchema = new Schema({
  triggeredAt: { type: Date, required: true, default: Date.now },
});

export type TimeRecord = InferSchemaType<typeof timeRecordSchema>;

// 熱重載時避免 OverwriteModelError
export const TimeRecordModel: Model<TimeRecord> =
  (mongoose.models.TimeRecord as Model<TimeRecord> | undefined) ??
  mongoose.model<TimeRecord>("TimeRecord", timeRecordSchema);
