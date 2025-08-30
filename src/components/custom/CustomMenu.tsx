import { Link, useLocation } from "react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../ui/navigation-menu";
import { cn } from "@/lib/utils";

export const CustomMenu = () => {
  const { pathname } = useLocation();

  const isActive = (path: string) => pathname === path;

  return (
    <>
      <NavigationMenu className="py-5">
        <NavigationMenuList>
          {/* Inicio */}
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={cn(isActive("/") && "bg-slate-300 ", "p-2 rounded-md")}
            >
              <Link to="/">Inicio</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          {/* search */}
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={cn(
                isActive("/search") && "bg-slate-300 ",
                "p-2 rounded-md"
              )}
            >
              <Link to="/search">Buscar Superheroes</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </>
  );
};
