import type { Hero } from "../types/hero.interface";
import { HeroGridCard } from "./HeroGridCard";

interface Props {
  data?: Hero[];
}

export const HeroGrid = ({ data }: Props) => {
  return (
    <>
      {" "}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {/* Hero Card 1 - Superman */}
        {data?.map((hero) => (
          <HeroGridCard key={hero.id} hero={hero} />
        ))}
        {/*  */}
      </div>
    </>
  );
};
