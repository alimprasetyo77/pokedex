import type { IPokemon } from "../../types/pokemon-type";
import Badge from "../atoms/Badge";

interface BadgeListProps {
  badges: IPokemon["types"];
}

export default function BadgeList({ badges }: BadgeListProps) {
  return (
    <div className="flex flex-wrap gap-1">
      {badges.map((badge) => (
        <Badge key={badge.slot} variant={badge.type.name}>
          {badge.type.name}
        </Badge>
      ))}
    </div>
  );
}
