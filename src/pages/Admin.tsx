import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2, RefreshCcw, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as api from '@/services/api';
import { FoodItem, FoodCategory } from '@/types/wedding';
import { defaultFoodItems } from '@/data/defaultFoodItems';
import { toast } from 'sonner';

const categories: FoodCategory[] = ['breakfast', 'lunch', 'snack', 'dinner', 'sweet', 'starter'];

const Admin = () => {
    const navigate = useNavigate();
    const [items, setItems] = useState<FoodItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [newItem, setNewItem] = useState<Partial<FoodItem>>({
        name: '',
        costPerPlate: 0,
        costPrice: 0,
        category: 'breakfast'
    });

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            setIsLoading(true);
            const data = await api.getMasterItems();
            setItems(data);
        } catch (error) {
            console.error('Error fetching master items:', error);
            toast.error('Failed to load master items');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddItem = async () => {
        if (!newItem.name || newItem.costPerPlate === undefined) {
            toast.error('Please fill in all fields');
            return;
        }

        if (newItem.costPerPlate < 0 || newItem.costPrice < 0) {
            toast.error('Prices cannot be negative');
            return;
        }

        if (newItem.costPrice > newItem.costPerPlate) {
            toast.error('Cost Price cannot be greater than Selling Price');
            return;
        }

        const id = `item-${Math.random().toString(36).substring(2, 9)}`;
        const itemToAdd = { ...newItem, id, isCustom: true } as FoodItem;

        try {
            await api.updateMasterItem(id, itemToAdd);
            setItems([...items, itemToAdd]);
            setNewItem({ name: '', costPerPlate: 0, costPrice: 0, category: 'breakfast' });
            toast.success('Item added successfully');
        } catch (error) {
            console.error('Failed to add item:', error);
            toast.error('Failed to add item');
        }
    };

    const handleDeleteItem = async (id: string) => {
        if (!confirm('Are you sure you want to delete this item?')) return;

        try {
            await api.deleteMasterItem(id);
            setItems(items.filter(item => item.id !== id));
            toast.success('Item deleted');
        } catch (error) {
            console.error('Failed to delete item:', error);
            toast.error('Failed to delete item');
        }
    };

    const handleUpdateItem = async (id: string, updates: Partial<FoodItem>) => {
        const currentItem = items.find(i => i.id === id);
        if (!currentItem) return;

        const merged = { ...currentItem, ...updates };

        // Basic validation for numbers
        if (merged.costPerPlate < 0 || merged.costPrice < 0) {
            return;
        }

        try {
            await api.updateMasterItem(id, merged);
            setItems(items.map(item => item.id === id ? merged : item));
        } catch (error) {
            console.error('Failed to update item:', error);
        }
    };

    const handleSeedDefaults = async () => {
        if (!confirm('This will replace all current master items with the default list. Continue?')) return;

        try {
            setIsSaving(true);
            await api.seedMasterItems(defaultFoodItems);
            setItems(defaultFoodItems);
            toast.success('Reset to defaults successful');
        } catch (error) {
            toast.error('Failed to reset to defaults');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-background p-6">
            <div className="container max-w-5xl space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                        <h1 className="text-3xl font-display font-bold">Admin Panel</h1>
                    </div>
                    <Button variant="outline" onClick={handleSeedDefaults} disabled={isSaving} className="gap-2">
                        <RefreshCcw className={`h-4 w-4 ${isSaving ? 'animate-spin' : ''}`} />
                        Reset to Defaults
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Add New Food Item</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    value={newItem.name}
                                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                    placeholder="Item name"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="sellingPrice">Selling Price (₹)</Label>
                                <Input
                                    id="sellingPrice"
                                    type="number"
                                    value={newItem.costPerPlate}
                                    onChange={(e) => setNewItem({ ...newItem, costPerPlate: Number(e.target.value) })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="costPrice">Cost Price (₹)</Label>
                                <Input
                                    id="costPrice"
                                    type="number"
                                    value={newItem.costPrice}
                                    onChange={(e) => setNewItem({ ...newItem, costPrice: Number(e.target.value) })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select
                                    value={newItem.category}
                                    onValueChange={(value) => setNewItem({ ...newItem, category: value as FoodCategory })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map(cat => (
                                            <SelectItem key={cat} value={cat}>
                                                {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button onClick={handleAddItem} className="gap-2">
                                <Plus className="h-4 w-4" /> Add Item
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Master Food Items</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Selling (₹)</TableHead>
                                    <TableHead>Cost (₹)</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isLoading ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-8">
                                            Loading items...
                                        </TableCell>
                                    </TableRow>
                                ) : items.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                            No items found. Click "Reset to Defaults" to seed the database.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    items.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell>
                                                <Input
                                                    className="h-8 border-transparent hover:border-input focus:border-input"
                                                    value={item.name}
                                                    onChange={(e) => handleUpdateItem(item.id, { name: e.target.value })}
                                                />
                                            </TableCell>
                                            <TableCell className="capitalize">{item.category}</TableCell>
                                            <TableCell>
                                                <Input
                                                    type="number"
                                                    className="h-8 w-24 border-transparent hover:border-input focus:border-input"
                                                    value={item.costPerPlate}
                                                    onChange={(e) => handleUpdateItem(item.id, { costPerPlate: Number(e.target.value) })}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Input
                                                    type="number"
                                                    className="h-8 w-24 border-transparent hover:border-input focus:border-input"
                                                    value={item.costPrice}
                                                    onChange={(e) => handleUpdateItem(item.id, { costPrice: Number(e.target.value) })}
                                                />
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleDeleteItem(item.id)}
                                                    className="text-destructive hover:bg-destructive/10"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Admin;
