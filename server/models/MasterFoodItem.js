import mongoose from 'mongoose';

const MasterFoodItemSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    costPerPlate: { type: Number, required: true },
    costPrice: { type: Number, default: 0 },
    category: { type: String, required: true },
    isHidden: { type: Boolean, default: false }
});

export const MasterFoodItem = mongoose.model('MasterFoodItem', MasterFoodItemSchema);
