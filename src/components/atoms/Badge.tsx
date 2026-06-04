import type { PropsWithChildren } from "react";

interface BadgeProps extends PropsWithChildren {
  variant: string;
}

export default function Badge({ variant, children }: BadgeProps) {
  const styles: Record<string, string> = {
    default: "bg-gray-500",
    fire: "bg-red-500",
    water: "bg-blue-500",
    grass: "bg-green-600",
    electric: "bg-yellow-400",
    poison: "bg-purple-600",
    flying: "bg-sky-400",
    ground: "bg-amber-700",
    rock: "bg-stone-500",
    bug: "bg-lime-600",
    ghost: "bg-indigo-800",
    steel: "bg-slate-400",
    psychic: "bg-pink-500",
    ice: "bg-cyan-300",
    dragon: "bg-violet-700",
    dark: "bg-neutral-800",
    fairy: "bg-rose-300",
    fighting: "bg-orange-700",
    normal: "bg-gray-400",
  };

  const key = variant.toLowerCase().trim();
  const colorClass = styles[key] || styles["default"];

  return (
    <div className={`flex items-center justify-center px-2.5 py-0.5 h-6 rounded-full ${colorClass}`}>
      <span className="text-[10px] uppercase font-bold text-white">{children}</span>
    </div>
  );
}
