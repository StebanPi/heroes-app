import { createHashRouter, Navigate } from "react-router";

import { AdminLayout } from "@/admin/layouts/AdminLayout";

import { HeroesLayout } from "@/heroes/layouts/HeroesLayout";
import { HeroPage } from "@/heroes/pages/hero/HeroPage";
import { HomePage } from "@/heroes/pages/home/HomePage";

import { lazy } from "react";

const SearchPage = lazy(() => import("@/heroes/pages/search/SearchPage"));
const AdminPage = lazy(() => import("@/admin/pages/AdminPage"));

export const router = createHashRouter([
  {
    path: "/",
    element: <HeroesLayout></HeroesLayout>,
    children: [
      {
        index: true,
        element: <HomePage></HomePage>,
      },
      {
        path: "heroes/:idSlug",
        element: <HeroPage></HeroPage>,
      },
      {
        path: "search",
        element: <SearchPage></SearchPage>,
      },
      {
        path: "*",
        element: <Navigate to={"/"}></Navigate>,
      },
    ],
  },

  {
    path: "/admin",
    element: <AdminLayout></AdminLayout>,
    children: [
      {
        index: true,
        element: <AdminPage></AdminPage>,
      },
    ],
  },
]);
