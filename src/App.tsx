import Navbar from "./components/organisms/Navbar";
import PokemonDetail from "./components/organisms/PokemonDetail";
import PokemonGrid from "./components/organisms/PokemonGrid";
import MainLayout from "./components/templates/MainLayout";

export default function App() {
  return (
    <div className="h-screen bg-gray-100 ">
      <Navbar />
      <MainLayout>
        <PokemonGrid />
        <PokemonDetail />
      </MainLayout>
    </div>
  );
}
