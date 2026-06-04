import { useEffect, useState } from "react";
import FilterSelect from "./components/molecules/FilterSelect";
import Navbar from "./components/organisms/Navbar";
import PokemonDetail from "./components/organisms/PokemonDetail";
import PokemonGrid from "./components/organisms/PokemonGrid";
import MainLayout from "./components/templates/MainLayout";
import type { IPokemon, IPokemonListResponse } from "./types/pokemon-type";
import axios from "axios";

export default function App() {
  const [pokemons, setPokemons] = useState<IPokemon[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<IPokemon | null>(null);
  const [url, setUrl] = useState<string>("https://pokeapi.co/api/v2/pokemon?limit=20");

  useEffect(() => {
    fetchPokemons();
  }, []);

  const fetchPokemons = async (nextUrl = url) => {
    try {
      const response = await axios.get<IPokemonListResponse>(nextUrl);

      const detailedData = await Promise.all(
        response.data.results.map(async (poke) => {
          const detail = await axios.get<IPokemon>(poke.url);
          return detail.data;
        }),
      );

      setPokemons((prev) => [...prev, ...detailedData]);
      setUrl(response.data.next || "");
    } catch (error: any) {
      console.error("Error fetching pokemons:", error);
    }
  };

  const handleSearch = async (value: string) => {
    if (!value) {
      setPokemons([]);
      setUrl("https://pokeapi.co/api/v2/pokemon?limit=20");
      fetchPokemons("https://pokeapi.co/api/v2/pokemon?limit=20");
      return;
    }
    try {
      const response = await axios.get<IPokemon>(`https://pokeapi.co/api/v2/pokemon/${value.toLowerCase()}`);
      setPokemons([response.data]);
    } catch (error) {
      console.error("Error searching:", error);
    }
  };

  const handleFilterChange = async (type: string) => {
    if (type === "all") {
      setPokemons([]);
      setUrl("https://pokeapi.co/api/v2/pokemon?limit=20");
      fetchPokemons("https://pokeapi.co/api/v2/pokemon?limit=20");
      return;
    }
    try {
      const response = await axios.get(`https://pokeapi.co/api/v2/type/${type}`);
      const detailedData = await Promise.all(
        response.data.pokemon.map(async (p: any) => (await axios.get<IPokemon>(p.pokemon.url)).data),
      );
      setPokemons(detailedData);
    } catch (error) {
      console.error("Error filtering:", error);
    }
  };

  const handleSelectPokemon = (pokemon: IPokemon) => setSelectedPokemon(pokemon);
  const filterOptions = [
    { value: "all", label: "All Types" },
    { value: "fire", label: "Fire" },
    { value: "water", label: "Water" },
    { value: "grass", label: "Grass" },
    { value: "electric", label: "Electric" },
    { value: "poison", label: "Poison" },
    { value: "flying", label: "Flying" },
    { value: "ground", label: "Ground" },
    { value: "rock", label: "Rock" },
    { value: "bug", label: "Bug" },
    { value: "ghost", label: "Ghost" },
    { value: "steel", label: "Steel" },
    { value: "psychic", label: "Psychic" },
    { value: "ice", label: "Ice" },
    { value: "dragon", label: "Dragon" },
    { value: "dark", label: "Dark" },
    { value: "fairy", label: "Fairy" },
    { value: "fighting", label: "Fighting" },
    { value: "normal", label: "Normal" },
  ];
  return (
    <div className="h-screen bg-slate-50 ">
      <Navbar onSearch={handleSearch} />
      <MainLayout>
        <div className="col-span-2 space-y-4">
          <div className="col-span-4 p-4 bg-white rounded-lg border border-gray-200">
            <FilterSelect options={filterOptions} placeholder="Filter by type..." onFilter={handleFilterChange} />
          </div>
          <PokemonGrid data={pokemons} onSelect={handleSelectPokemon} />
          {url && (
            <button onClick={() => fetchPokemons()} className="w-full p-2 bg-blue-500 text-white rounded">
              Load More
            </button>
          )}
        </div>
        <PokemonDetail pokemon={selectedPokemon} />
      </MainLayout>
    </div>
  );
}
