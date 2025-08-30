import { RouterProvider } from "react-router";
import { router } from "./router/AppRoutes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { FavoriteHeroesProvider } from "./heroes/context/FavoriteHeroesContext";

const queryClient = new QueryClient();

const App = () => {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <FavoriteHeroesProvider>
          <RouterProvider router={router} />

          <ReactQueryDevtools initialIsOpen={false} />
        </FavoriteHeroesProvider>
      </QueryClientProvider>
    </>
  );
};
export default App;
