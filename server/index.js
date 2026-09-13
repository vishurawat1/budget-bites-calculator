import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });
dotenv.config();

import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node';
import { Budget } from './models/Budget.js';
import { MasterFoodItem } from './models/MasterFoodItem.js';

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// Use Clerk Express middleware to protect budget routes
const requireAuth = ClerkExpressRequireAuth();


// Get all budgets for a user
app.get('/api/budgets', requireAuth, async (req, res) => {
    try {
        const budgets = await Budget.find({ userId: req.auth.userId }).select('name state.eventName state.eventDate updatedAt').sort({ updatedAt: -1 });
        // Map over the result to return the fields the frontend expects (eventName, eventDate instead of state.eventName)
        const mappedBudgets = budgets.map(b => ({
            _id: b._id,
            eventName: b.name || b.state?.eventName || 'Untitled Budget',
            eventDate: b.state?.eventDate,
            updatedAt: b.updatedAt,
            createdAt: b._id.getTimestamp()
        }));
        res.json(mappedBudgets);
    } catch (error) {
        console.error("GET /api/budgets ERROR:", error);
        res.status(500).json({ message: 'Error fetching budgets', error: error.message, stack: error.stack });
    }
});

// Get a single budget by ID
app.get('/api/budgets/:id', requireAuth, async (req, res) => {
    try {
        const budget = await Budget.findOne({ _id: req.params.id, userId: req.auth.userId });
        if (!budget) return res.status(404).json({ message: 'Budget not found' });
        res.json(budget);
    } catch (error) {
        console.error("GET /api/budgets/:id ERROR:", error);
        res.status(500).json({ message: 'Error fetching budget', error: error.message, stack: error.stack });
    }
});

// Create a new budget
app.post('/api/budgets', requireAuth, async (req, res) => {
    try {
        const { state, customFoodItems, itemNameOverrides, name } = req.body;
        const budget = new Budget({
            userId: req.auth.userId,
            name: name || state?.eventName || 'Untitled Budget',
            state,
            customFoodItems,
            itemNameOverrides
        });
        await budget.save();
        res.json(budget);
    } catch (error) {
        console.error("POST /api/budgets ERROR:", error);
        res.status(500).json({ message: 'Error creating budget', error: error.message, stack: error.stack });
    }
});

// Update an existing budget
app.put('/api/budgets/:id', requireAuth, async (req, res) => {
    try {
        const { state, customFoodItems, itemNameOverrides, name } = req.body;
        const budget = await Budget.findOneAndUpdate(
            { _id: req.params.id, userId: req.auth.userId },
            { 
                name: name || state?.eventName || 'Untitled Budget',
                state, 
                customFoodItems, 
                itemNameOverrides 
            },
            { new: true }
        );
        if (!budget) return res.status(404).json({ message: 'Budget not found' });
        res.json(budget);
    } catch (error) {
        console.error("PUT /api/budgets/:id ERROR:", error);
        res.status(500).json({ message: 'Error updating budget', error: error.message, stack: error.stack });
    }
});

// Delete a budget
app.delete('/api/budgets/:id', requireAuth, async (req, res) => {
    try {
        const budget = await Budget.findOneAndDelete({ _id: req.params.id, userId: req.auth.userId });
        if (!budget) return res.status(404).json({ message: 'Budget not found' });
        res.json({ message: 'Budget deleted' });
    } catch (error) {
        console.error("DELETE /api/budgets/:id ERROR:", error);
        res.status(500).json({ message: 'Error deleting budget', error: error.message, stack: error.stack });
    }
});

// Master Data Routes

// Get all master food items
app.get('/api/master-items', async (req, res) => {
    try {
        const items = await MasterFoodItem.find();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching master items', error });
    }
});

// Seed master items (bulk update)
app.post('/api/master-items/seed', async (req, res) => {
    try {
        const { items } = req.body;
        // Clear existing and insert new
        await MasterFoodItem.deleteMany({});
        const result = await MasterFoodItem.insertMany(items);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: 'Error seeding items', error });
    }
});

// Update or create a single master item
app.put('/api/master-items/:id', async (req, res) => {
    try {
        const { name, costPerPlate, costPrice, category, isHidden } = req.body;
        const item = await MasterFoodItem.findOneAndUpdate(
            { id: req.params.id },
            { name, costPerPlate, costPrice, category, isHidden },
            { new: true, upsert: true }
        );
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: 'Error updating item', error });
    }
});

// Delete a master item
app.delete('/api/master-items/:id', async (req, res) => {
    try {
        await MasterFoodItem.findOneAndDelete({ id: req.params.id });
        res.json({ message: 'Item deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting item', error });
    }
});

// Global Error Handler for Clerk and other middleware
app.use((err, req, res, next) => {
    console.error("Global Error Handler caught:", err.message);
    if (err.message === 'Unauthenticated' || err.statusCode === 401) {
        return res.status(401).json({ message: 'Unauthorized / Invalid Clerk Token', error: err.message });
    }
    res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
