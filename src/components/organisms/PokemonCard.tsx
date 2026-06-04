import type { IPokemon } from "../../types/pokemon-type";
import BadgeList from "../molecules/BadgeList";

interface PokemonCardProps {
  pokemon: IPokemon;
  onSelect: (pokemon: IPokemon) => void;
}

export default function PokemonCard({ pokemon, onSelect }: PokemonCardProps) {
  return (
    <div
      className="bg-white rounded-lg p-3 border border-gray-200 hover:shadow-lg transition-shadow duration-300 cursor-pointer max-h-fit"
      onClick={() => onSelect(pokemon)}>
      <div className="w-full h-24 mb-4 flex items-center justify-center bg-gray-50 rounded">
        <img src={pokemon.sprites.front_default} alt={pokemon.name} className="object-contain w-full h-full" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 capitalize">{pokemon.name}</h3>
      <p className="text-sm text-gray-600">#{pokemon.id}</p>
      <div className="mt-2">
        <BadgeList badges={pokemon.types} />
      </div>
    </div>
  );
}
