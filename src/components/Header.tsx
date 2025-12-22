import { Heart } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary shadow-soft">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground tracking-tight">
              KS Farms
            </h1>
            <p className="text-lg text-muted-foreground font-body font-medium">
              Expenditure calculator
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-block text-sm text-muted-foreground">
            Plan your perfect celebration
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
