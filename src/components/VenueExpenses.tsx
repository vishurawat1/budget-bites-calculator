import { useState } from 'react';
import { Plus, Trash2, Edit2, Check, Building2, Waves, BedDouble, MoreHorizontal } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { VenueExpense } from '@/types/wedding';

interface VenueExpensesProps {
  expenses: VenueExpense[];
  total: number;
  onAdd: (name: string, amount: number) => void;
  onUpdate: (id: string, updates: Partial<Omit<VenueExpense, 'id'>>) => void;
  onRemove: (id: string) => void;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const presetExpenses = [
  { name: 'Hall Fees', icon: Building2 },
  { name: 'Room Fees', icon: BedDouble },
  { name: 'Swimming Pool Fees', icon: Waves },
  { name: 'Other', icon: MoreHorizontal },
];

const VenueExpenses = ({ expenses, total, onAdd, onUpdate, onRemove }: VenueExpensesProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAmount, setEditAmount] = useState(0);

  const handleAdd = () => {
    if (newName.trim() && newAmount > 0) {
      onAdd(newName.trim(), newAmount);
      setNewName('');
      setNewAmount(0);
      setIsAdding(false);
    }
  };

  const handleQuickAdd = (name: string) => {
    setNewName(name);
    setNewAmount(0);
    setIsAdding(true);
  };

  const handleEdit = (expense: VenueExpense) => {
    setEditingId(expense.id);
    setEditName(expense.name);
    setEditAmount(expense.amount);
  };

  const handleSaveEdit = () => {
    if (editingId && editName.trim()) {
      onUpdate(editingId, { name: editName.trim(), amount: editAmount });
      setEditingId(null);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="font-display text-xl flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            Venue & Other Expenses
          </CardTitle>
          <span className="text-lg font-semibold text-primary rupee">
            {formatCurrency(total)}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Quick Add Buttons */}
        {!isAdding && (
          <div className="flex flex-wrap gap-2">
            {presetExpenses.map((preset) => {
              const Icon = preset.icon;
              const exists = expenses.some(e => e.name === preset.name);
              return (
                <Button
                  key={preset.name}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAdd(preset.name)}
                  disabled={exists && preset.name !== 'Other'}
                  className="gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {preset.name}
                </Button>
              );
            })}
          </div>
        )}

        {/* Add New Form */}
        {isAdding && (
          <div className="p-4 border rounded-lg bg-muted/30 space-y-3 animate-fade-in">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Expense Name</label>
                <Input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g., Decoration"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Amount (₹)</label>
                <Input
                  type="number"
                  value={newAmount || ''}
                  onChange={(e) => setNewAmount(Number(e.target.value))}
                  placeholder="0"
                  min="0"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAdd} variant="accent" size="sm">
                Add Expense
              </Button>
              <Button onClick={() => setIsAdding(false)} variant="ghost" size="sm">
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Expenses List */}
        {expenses.length > 0 && (
          <div className="space-y-2">
            {expenses.map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between p-3 border rounded-lg bg-background hover:bg-muted/30 transition-colors group"
              >
                {editingId === expense.id ? (
                  <div className="flex items-center gap-2 flex-1">
                    <Input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="h-8 text-sm"
                    />
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">₹</span>
                      <Input
                        type="number"
                        value={editAmount || ''}
                        onChange={(e) => setEditAmount(Number(e.target.value))}
                        className="h-8 w-24 text-sm"
                        min="0"
                      />
                    </div>
                    <Button size="sm" variant="ghost" onClick={handleSaveEdit} className="h-8 px-2">
                      <Check className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <>
                    <span className="font-medium text-sm">{expense.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground rupee">
                        {formatCurrency(expense.amount)}
                      </span>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEdit(expense)}
                          className="p-1 hover:bg-primary/10 rounded"
                        >
                          <Edit2 className="h-3.5 w-3.5 text-muted-foreground hover:text-primary" />
                        </button>
                        <button
                          onClick={() => onRemove(expense.id)}
                          className="p-1 hover:bg-destructive/10 rounded"
                        >
                          <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Add Custom Button */}
        {!isAdding && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setNewName('');
              setIsAdding(true);
            }}
            className="w-full border border-dashed border-primary/30 hover:border-primary gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Custom Expense
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default VenueExpenses;
