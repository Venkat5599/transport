import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";

interface SearchFormProps {
  onSearch: (from: string, to: string) => void;
  isLoading?: boolean;
}

const POPULAR_LOCATIONS = [
  "SRM University",
  "Kattankulathur",
  "Potheri",
  "Maraimalai Nagar",
  "Chengalpattu",
  "Tambaram",
  "Chennai Central",
  "Guindy",
  "Vadapalani",
  "Koyambedu",
];

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (from && to) {
      onSearch(from, to);
    }
  };

  const swapLocations = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
        <div className="space-y-2">
          <Label htmlFor="from" className="text-white/80">From</Label>
          <Input
            id="from"
            placeholder="SRM pickup point"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            list="locations-from"
            className="h-12"
          />
          <datalist id="locations-from">
            {POPULAR_LOCATIONS.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          className="hidden md:flex"
          onClick={swapLocations}
        >
          ↔
        </Button>

        <div className="space-y-2">
          <Label htmlFor="to" className="text-white/80">To</Label>
          <Input
            id="to"
            placeholder="Campus or city stop"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            list="locations-to"
            className="h-12"
          />
          <datalist id="locations-to">
            {POPULAR_LOCATIONS.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading || !from || !to}>
        <Search className="h-4 w-4 mr-2" />
        {isLoading ? "Searching..." : "Search Buses"}
      </Button>
    </form>
  );
}