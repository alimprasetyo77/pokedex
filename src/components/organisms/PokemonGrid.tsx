import type { IPokemon } from "../../types/pokemon-type";
import PokemonCard from "./PokemonCard";

interface PokemonGridProps {
  data: IPokemon[];
  onSelect: (pokemon: IPokemon) => void;
}

export default function PokemonGrid({ data, onSelect }: PokemonGridProps) {
  return (
    <div className="grid grid-cols-4 gap-4 pr-4 py-2 overflow-y-scroll h-full max-h-[70vh]">
      {data.map((pokemon, index) => (
        <PokemonCard key={index} pokemon={pokemon} onSelect={onSelect} />
      ))}
    </div>
  );
}
