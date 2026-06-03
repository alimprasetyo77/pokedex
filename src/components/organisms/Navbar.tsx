import { useState } from "react";
import Searchbar from "../molecules/Searchbar";

export default function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <div className="flex items-center justify-center shadow p-4 bg-white">
      <Searchbar onSearch={(v) => setSearchTerm(v)} />
      <span className="text-xs">{searchTerm ? `${searchTerm}` : ""}</span>
    </div>
  );
}
