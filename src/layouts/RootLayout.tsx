import { NavLink, Outlet } from "react-router";
import ThemeSwitcher from "../components/ThemeSwitcher";
import { useCollectionStore } from "../store/useCollectionStore";

export function RootLayout() {
  const favoriteCount = useCollectionStore((state) => state.ids.length);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "bg-primary text-primary-content font-semibold rounded-lg min-h-11 flex items-center px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      : "hover:bg-base-200 rounded-lg min-h-11 flex items-center px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      {/* แถบเมนูด้านบน */}
      <header className="border-b border-base-200 bg-base-100/95 backdrop-blur sticky top-0 z-30">
        <div className="navbar mx-auto max-w-7xl flex-wrap gap-2 px-4 md:px-8">
          <div className="flex-1 min-w-0">
            <NavLink
              to="/"
              className="text-lg sm:text-xl font-bold text-primary whitespace-nowrap rounded-lg px-1 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Kitchen Compass
            </NavLink>
          </div>

          <div className="order-2 md:order-3 flex-none">
            <ThemeSwitcher />
          </div>

          <nav aria-label="เมนูหลัก" className="order-3 w-full md:order-2 md:w-auto">
            <ul className="menu menu-horizontal w-full flex-wrap justify-start gap-1.5 px-0 py-1 md:w-auto md:justify-end">
              <li>
                <NavLink to="/" end className={navLinkClass}>
                  เมนูทั้งหมด
                </NavLink>
              </li>
              <li>
                <NavLink to="/collection" className={navLinkClass}>
                  รายการโปรด
                  {favoriteCount > 0 && (
                    <span className="badge badge-secondary badge-sm">
                      {favoriteCount}
                    </span>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink to="/extended" className={navLinkClass}>
                  ฟีเจอร์เสริม
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={navLinkClass}>
                  เกี่ยวกับเรา
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* เนื้อหาหลักของแต่ละหน้า */}
      <main className="flex-1 container mx-auto px-4 md:px-8 py-6 max-w-7xl">
        <Outlet />
      </main>

      <footer className="footer footer-center p-4 bg-base-200 text-base-content text-sm">
        <p>CS240 Final Project — Powered by TheMealDB API</p>
      </footer>
    </div>
  );
}
