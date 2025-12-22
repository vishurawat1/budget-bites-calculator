import { Fuel, Users2, Percent, IndianRupee } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ExtraCharges as ExtraChargesType } from '@/types/wedding';
import { cn } from '@/lib/utils';

interface ExtraChargesProps {
  charges: ExtraChargesType;
  onUpdate: (charges: Partial<ExtraChargesType>) => void;
}

const ExtraChargesComponent = ({ charges, onUpdate }: ExtraChargesProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <span className="text-xl">📋</span>
          Extra Charges
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Gas */}
        <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
          <Fuel className="h-5 w-5 text-primary" />
          <label className="text-sm font-medium font-body flex-1">Gas Charges</label>
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">₹</span>
            <Input
              type="number"
              value={charges.gas}
              onChange={(e) => onUpdate({ gas: Number(e.target.value) })}
              className="w-24"
              min={0}
            />
          </div>
        </div>

        {/* Staff */}
        <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
          <Users2 className="h-5 w-5 text-primary" />
          <label className="text-sm font-medium font-body flex-1">Staff Charges</label>
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">₹</span>
            <Input
              type="number"
              value={charges.staff}
              onChange={(e) => onUpdate({ staff: Number(e.target.value) })}
              className="w-24"
              min={0}
            />
          </div>
        </div>

        {/* Wastage */}
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-3 mb-3">
            <Percent className="h-5 w-5 text-primary" />
            <label className="text-sm font-medium font-body">Wastage Buffer</label>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <Button
                size="sm"
                variant={charges.wastageType === 'percentage' ? 'default' : 'outline'}
                onClick={() => onUpdate({ wastageType: 'percentage' })}
                className="gap-1"
              >
                <Percent className="h-3.5 w-3.5" />
                Percentage
              </Button>
              <Button
                size="sm"
                variant={charges.wastageType === 'fixed' ? 'default' : 'outline'}
                onClick={() => onUpdate({ wastageType: 'fixed' })}
                className="gap-1"
              >
                <IndianRupee className="h-3.5 w-3.5" />
                Fixed
              </Button>
            </div>
            <Input
              type="number"
              value={charges.wastageValue}
              onChange={(e) => onUpdate({ wastageValue: Number(e.target.value) })}
              className="w-24 ml-auto"
              min={0}
            />
            <span className="text-sm text-muted-foreground">
              {charges.wastageType === 'percentage' ? '%' : '₹'}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExtraChargesComponent;
