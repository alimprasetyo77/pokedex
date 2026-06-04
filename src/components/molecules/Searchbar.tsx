import { BiSearch } from "react-icons/bi";
import Input from "../atoms/Input";

interface SearchbarProps {
  onSearch: (query: string) => void;
}

export default function Searchbar({ onSearch }: SearchbarProps) {
  return (
    <div className="flex items-center  text-sm text-gray-900 bg-slate-50 border border-gray-200 rounded-lg max-w-2xl w-full px-2 py-1">
      <BiSearch className="size-5 text-gray-500 mx-1" />
      <Input
        placeholder="Search pokemon by name or number"
        className="flex-1 bg-transparent! border-none shadow-none! rounded-none! w-full focus:ring-0! focus:border-none! text-lg"
        onChange={(e) => onSearch?.(e.target.value)}
      />
    </div>
  );
}
