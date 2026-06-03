import mongoose from 'mongoose';

const BudgetSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  name: { type: String, default: 'Untitled Budget' },
  state: { type: mongoose.Schema.Types.Mixed, default: {} },
  customFoodItems: { type: Array, default: [] },
  itemNameOverrides: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { timestamps: true });

export const Budget = mongoose.model('Budget', BudgetSchema);
