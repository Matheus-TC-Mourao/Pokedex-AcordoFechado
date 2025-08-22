import { Skeleton } from "../ui/skeleton";

export default function PokemonCardSkeleton() {
  return (
    <div className="p-4 border rounded-xl shadow-md bg-white flex flex-col items-center gap-3">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-32 w-32 rounded-lg" />
    </div>
  );
}
