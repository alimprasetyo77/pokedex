import axios from "axios";
import type { IPokemon } from "../../types/pokemon-type";
import BadgeList from "../molecules/BadgeList";
import { useEffect, useState } from "react";
import Badge from "../atoms/Badge";
import { PiSelection } from "react-icons/pi";

interface PokemonDetailProps {
  pokemon: IPokemon | null;
}

export default function PokemonDetail({ pokemon }: PokemonDetailProps) {
  const [data, setData] = useState<{ strengths: string[]; weaknesses: string[]; desc: string }>();
  useEffect(() => {
    if (!pokemon) return;
    fetchPokemonDetail();
  }, [pokemon]);

  const fetchPokemonDetail = async () => {
    try {
      const speciesRes = await axios.get(pokemon!.species.url);
      const species = await speciesRes.data;
      const flavorText = species.flavor_text_entries
        .find((e: any) => e.language.name === "en")
        .flavor_text.replace(/\f/g, " ");

      const typeResults = await Promise.all(pokemon!.types.map((t) => axios.get(t.type.url).then((res) => res.data)));

      const strengths = [
        ...new Set(typeResults.flatMap((r) => r.damage_relations.double_damage_to.map((t: any) => t.name))),
      ];
      const weaknesses = [
        ...new Set(typeResults.flatMap((r) => r.damage_relations.double_damage_from.map((t: any) => t.name))),
      ];

      setData({ desc: flavorText, strengths, weaknesses });
    } catch (error) {
      console.error("Error fetching Pokemon detail:", error);
      return null;
    }
  };

  return (
    <>
      {!pokemon ? (
        <div className="bg-white rounded-lg p-4  border border-gray-200 space-y-4">
          <div className="mx-auto pt-28 flex flex-col items-center gap-2 *:text-gray-300">
            <PiSelection className="size-20" />
            <h2 className="text-xl font-medium">Select a Pokémon to see details</h2>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg p-4  border border-gray-200 space-y-4">
          <div className="flex flex-col items-end gap-2">
            <h2 className="text-xl font-bold text-gray-900 capitalize">{pokemon.name}</h2>
            <div className="flex items-center gap-2">
              <p className="text-gray-600">#{pokemon.order}</p>
              <BadgeList badges={pokemon.types} />
            </div>
          </div>

          <div className="w-full h-56 mb-4 flex items-center justify-center bg-gray-50 rounded">
            <img src={pokemon.sprites.front_default} alt={pokemon.name} className="object-contain w-full h-full" />
          </div>

          <div className="space-y-2">
            <h1 className="text-lg font-semibold text-gray-900">Description</h1>
            <p className="text-sm text-gray-700 ">{data?.desc}</p>
          </div>

          <div className="space-y-2">
            <h1 className="text-lg font-semibold text-gray-900">Abilities</h1>
            <div className="flex space-x-2">
              {pokemon.abilities.map((ability) => (
                <Badge variant={"default"}>{ability.ability.name}</Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-lg font-semibold text-gray-900">Type Advantages</h1>
            <div className="flex flex-wrap gap-2">
              {data?.strengths.map((type) => (
                <Badge variant="fire" key={type}>
                  {type}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-lg font-semibold text-gray-900">Type Weaknesses</h1>
            <div className="flex flex-wrap gap-2">
              {data?.weaknesses.map((type) => (
                <Badge variant="electric" key={type}>
                  {type}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
