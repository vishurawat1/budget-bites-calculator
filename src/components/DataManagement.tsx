import React from 'react';
import { Download, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BudgetState, FoodItem } from '@/types/wedding';
import { toast } from 'sonner';

interface DataManagementProps {
    state: BudgetState;
    customFoodItems: FoodItem[];
    itemNameOverrides: Record<string, string>;
    onImport: (data: { state: BudgetState; customFoodItems: FoodItem[]; itemNameOverrides: Record<string, string> }) => void;
}

const DataManagement: React.FC<DataManagementProps> = ({
    state,
    customFoodItems,
    itemNameOverrides,
    onImport,
}) => {
    const exportToJson = () => {
        const data = {
            state,
            customFoodItems,
            itemNameOverrides,
            version: '1.0',
            timestamp: new Date().toISOString(),
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `wedding-budget-${state.eventName || 'export'}-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        toast.success('Data exported successfully');
    };

    const importFromJson = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target?.result as string);
                if (data.state && data.customFoodItems && data.itemNameOverrides) {
                    onImport(data);
                    toast.success('Data imported successfully');
                } else {
                    toast.error('Invalid backup file format');
                }
            } catch (err) {
                toast.error('Failed to parse backup file');
            }
        };
        reader.readAsText(file);
        // Reset input
        event.target.value = '';
    };

    return (
        <div className="flex items-center gap-2">
            <Button
                variant="outline"
                size="sm"
                className="gap-2 h-8 text-xs sm:text-sm"
                onClick={exportToJson}
                title="Backup Data"
            >
                <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden xs:inline">Backup</span>
                <span className="xs:hidden">Export</span>
            </Button>

            <label className="cursor-pointer">
                <input
                    type="file"
                    accept=".json"
                    className="hidden"
                    onChange={importFromJson}
                />
                <div className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-xs sm:text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 px-3 gap-2" title="Restore Backup">
                    <Upload className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden xs:inline">Restore</span>
                    <span className="xs:hidden">Import</span>
                </div>
            </label>
        </div>
    );
};

export default DataManagement;
