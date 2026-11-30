import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { ItemsPage } from "./pages/ItemsPage";
import DetailPage from "./pages/DetailPage";
import CollectionPage from "./pages/CollectionPage";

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
        element: (
            <div className="p-8 text-center">
                หน้าฟีเจอร์เสริม (รอเพื่อน C มาใส่ ExtendedPage)
            </div>
        ),
      },
      {
        path: "about",
        element: (
            <div className="p-8 text-center">
                หน้าแนะนำสมาชิกกลุ่ม (รอเพื่อน C มาใส่ AboutPage)
            </div>
        ),
      },
    ],
  },
]);