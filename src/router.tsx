import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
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
        element: (
            <div className="p-8 text-center">
                หน้ารายละเอียดอาหาร (รอเพื่อน B มาใส่ DetailPage)
            </div>
        ),
      },
      {
        path: "collection",
        element: (
            <div className="p-8 text-center">
                หน้ารายการโปรด (รอเพื่อน B มาใส่ CollectionPage)
            </div>
        ),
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
 