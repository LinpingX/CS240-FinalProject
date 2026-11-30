import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import AboutPage from "./pages/AboutPage";
import CollectionPage from "./pages/CollectionPage";
import DetailPage from "./pages/DetailPage";
import ExtendedPage from "./pages/ExtendedPage";
import { ItemsPage } from "./pages/ItemsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <ItemsPage />,
      },
      {
        path: "item/:id",
        element: <DetailPage />,
      },
      {
        path: "collection",
        element: <CollectionPage />,
      },
      {
        path: "extended",
        element: <ExtendedPage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
    ],
  },
]);