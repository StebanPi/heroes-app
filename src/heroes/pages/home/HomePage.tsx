import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CustomTitle } from "../../../components/custom/CustomTitle";
import { HeroStats } from "../../components/HeroStats";
import { HeroGrid } from "../../components/HeroGrid";

import { CustomPagination } from "../../../components/custom/CustomPagination";
import { CustomBreadcrumbs } from "../../../components/custom/CustomBreadcrumbs";

import { useHeroSummary } from "@/heroes/hooks/useHeroSummary";
import { useHeroPaginated } from "@/heroes/hooks/useHeroPaginated";
import { useHomePage } from "@/heroes/hooks/useHomePage";
import { use } from "react";
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroesContext";

type Tabs = "all" | "favorites" | "heroes" | "villains";

export function HomePage() {
  const { page, limit, selectedTab, category, setSearchParams } = useHomePage();

  const { data: heroesResponse } = useHeroPaginated(+page, +limit, category);

  const { data: summary } = useHeroSummary();

  const { favoriteCount, favorites } = use(FavoriteHeroContext);

  return (
    <>
      <>
        {/* Header */}
        <CustomTitle
          title="Universo de SuperHeroes"
          description="Descubre, explora y administra super heroes y villanos"
        />

        <CustomBreadcrumbs currentPage="Super Heroes"></CustomBreadcrumbs>

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Tabs */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger
              value="all"
              onClick={() =>
                setSearchParams((prev) => {
                  prev.set("tab", "all");
                  prev.set("category", "all");
                  prev.set("page", "1");
                  return prev;
                })
              }
            >
              Todos los personajes ({summary?.totalHeroes})
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className="flex items-center gap-2"
              onClick={() =>
                setSearchParams((prev) => {
                  prev.set("tab", "favorites");
                  return prev;
                })
              }
            >
              Favoritos ({favoriteCount})
            </TabsTrigger>
            <TabsTrigger
              value="heroes"
              onClick={() =>
                setSearchParams((prev) => {
                  prev.set("tab", "heroes");
                  prev.set("category", "hero");
                  prev.set("page", "1");

                  return prev;
                })
              }
            >
              Heroes ({summary?.heroCount})
            </TabsTrigger>
            <TabsTrigger
              value="villains"
              onClick={() =>
                setSearchParams((prev) => {
                  prev.set("tab", "villains");
                  prev.set("category", "villain");
                  prev.set("page", "1");

                  return prev;
                })
              }
            >
              Villains ({summary?.villainCount})
            </TabsTrigger>
          </TabsList>

          {/* Character Grid */}

          <TabsContent value="all">
            {/* Mostrar todos los personajes */}
            <h1>Todos los personajes</h1>
            <HeroGrid data={heroesResponse?.heroes ?? []}></HeroGrid>
          </TabsContent>
          <TabsContent value="favorites">
            {/* Mostrar los personajes favoritos */}
            <h1>Personajes favoritos</h1>
            <HeroGrid data={favorites}></HeroGrid>
          </TabsContent>
          <TabsContent value="heroes">
            {/* Mostrar los personajes heroes */}
            <h1>Personajes heroes</h1>
            <HeroGrid data={heroesResponse?.heroes ?? []}></HeroGrid>
          </TabsContent>
          <TabsContent value="villains">
            {/* Mostrar los personajes villanos */}
            <h1>Personajes villanos</h1>
            <HeroGrid data={heroesResponse?.heroes ?? []}></HeroGrid>
          </TabsContent>
        </Tabs>

        {/* Pagination */}
        {selectedTab !== "favorites" && (
          <CustomPagination
            totalPages={heroesResponse?.pages ?? 1}
          ></CustomPagination>
        )}
      </>
    </>
  );
}
