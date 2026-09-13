import { useState, useEffect } from 'react';
import { Plus, Calendar, Trash2, FileText, ArrowLeft, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { getBudgets, createBudget, deleteBudget } from '@/services/api';
import { toast } from 'sonner';
import { useAuth, UserButton } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

interface BudgetSummary {
    _id: string;
    eventName: string;
    eventDate: string;
    createdAt: string;
    updatedAt: string;
}

interface BudgetListProps {
    onSelectBudget: (id: string) => void;
}

const BudgetList = ({ onSelectBudget }: BudgetListProps) => {
    const { getToken, userId } = useAuth();
    const [budgets, setBudgets] = useState<BudgetSummary[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (userId) {
            loadBudgets();
        }
    }, [userId]);

    const loadBudgets = async () => {
        if (!userId) return;
        try {
            setLoading(true);
            const token = await getToken();
            if (!token) throw new Error("No token");
            const data = await getBudgets(token);
            setBudgets(data);
        } catch (error: any) {
            const backendError = error.response?.data?.error || error.message;
            console.error("MongoDB failed! Backend says:", backendError);
            toast.error(`Database Error: ${backendError.substring(0, 50)}...`);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (!confirm('Are you sure you want to delete this budget?')) return;
        if (!userId) return;

        try {
            const token = await getToken();
            if (!token) throw new Error("No token");
            await deleteBudget(id, token);
            toast.success('Budget deleted from Database');
            loadBudgets();
        } catch (error: any) {
            const backendError = error.response?.data?.error || error.message;
            console.error("MongoDB failed! Backend says:", backendError);
            toast.error(`Database Error: ${backendError.substring(0, 50)}...`);
        }
    };

    const handleNewBudget = async () => {
        if (!userId) return;
        try {
            const token = await getToken();
            if (!token) throw new Error("No token");
            const newBudget = await createBudget(token, { name: 'Untitled Budget' });
            onSelectBudget(newBudget._id);
        } catch (error: any) {
            const backendError = error.response?.data?.error || error.message;
            console.error("MongoDB failed! Backend says:", backendError);
            toast.error(`Database Error: ${backendError.substring(0, 50)}...`);
        }
    };

    const formatDate = (dateStr: string) => {
        if (!dateStr) return 'No date set';
        try {
            return new Date(dateStr).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
            });
        } catch {
            return 'Invalid date';
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="sticky top-0 z-50 w-full border-b border-amber-500/20 bg-background/85 backdrop-blur-xl">
                <div className="container flex h-16 items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="icon" asChild className="h-9 w-9 text-muted-foreground hover:text-foreground">
                            <Link to="/">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div className="flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
                                <Sparkles className="w-4 h-4" />
                            </div>
                            <div>
                                <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight">Banquet Hall Budgets</h1>
                                <p className="text-xs text-muted-foreground font-body">Manage your saved event budgets & client proposals</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button onClick={handleNewBudget} className="gap-2 gradient-primary text-primary-foreground font-semibold shadow-gold-glow text-xs sm:text-sm">
                            <Plus className="h-4 w-4" />
                            <span>New Banquet Budget</span>
                        </Button>
                        <UserButton />
                    </div>
                </div>
            </header>

            <main className="container py-8">
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Loading budgets...</p>
                    </div>
                ) : budgets.length === 0 ? (
                    <div className="text-center py-12">
                        <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                        <h2 className="text-2xl font-semibold mb-2">No budgets yet</h2>
                        <p className="text-muted-foreground mb-6">Create your first budget to get started</p>
                        <Button onClick={handleNewBudget} className="gap-2">
                            <Plus className="h-4 w-4" />
                            Create Budget
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {budgets.map((budget) => (
                            <Card
                                key={budget._id}
                                className="cursor-pointer glass-card hover:border-amber-500/60 hover:shadow-gold-glow transition-all duration-300 group rounded-2xl"
                                onClick={() => onSelectBudget(budget._id)}
                            >
                                <CardHeader className="pb-3">
                                    <CardTitle className="flex items-center justify-between gap-2">
                                        <span className="truncate font-display text-xl font-bold group-hover:text-amber-500 transition-colors">
                                            {budget.eventName || 'Untitled Banquet Budget'}
                                        </span>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0"
                                            onClick={(e) => handleDelete(budget._id, e)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-body">
                                        <Calendar className="h-3.5 w-3.5 text-amber-500" />
                                        <span>{formatDate(budget.eventDate)}</span>
                                    </div>
                                    <p className="text-[11px] text-muted-foreground/70 mt-3 font-body">
                                        Last modified: {formatDate(budget.updatedAt)}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default BudgetList;
