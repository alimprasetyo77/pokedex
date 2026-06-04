import Searchbar from "../molecules/Searchbar";

interface NavbarProps {
  onSearch: (value: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  return (
    <div className="flex items-center justify-center  border-b border-gray-200 p-4 bg-white">
      <Searchbar
        onSearch={(v) => {
          onSearch?.(v);
        }}
      />
    </div>
  );
}
