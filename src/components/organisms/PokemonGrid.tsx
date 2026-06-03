import FilterSelect from "../molecules/FilterSelect";
import PokemonCard from "./PokemonCard";

export default function PokemonGrid() {
  return (
    <div className="col-span-2 grid grid-cols-4 gap-4 max-h-screen overflow-y-auto">
      <div className="col-span-4 p-4 bg-white rounded-lg  shadow-sm">
        <FilterSelect
          options={[
            { value: "all", label: "All Types" },
            { value: "fire", label: "Fire" },
            { value: "water", label: "Water" },
            { value: "grass", label: "Grass" },
          ]}
          placeholder="Filter by type..."
        />
      </div>
      {Array.from({ length: 12 }).map((_, index) => (
        <PokemonCard key={index} />
      ))}
    </div>
  );
}
