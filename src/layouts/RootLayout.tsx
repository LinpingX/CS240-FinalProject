import { NavLink, Outlet } from "react-router";
import { useCollectionStore } from "../store/useCollectionStore";

export function RootLayout() {
  const favoriteCount = useCollectionStore((state) => state.ids.length);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "bg-primary text-white font-semibold rounded-lg"
      : "hover:bg-base-200 rounded-lg";

  return (
    <div className="min-h-screen flex flex-col bg-base-100">
        {/* แถบเมนูด้านบน */}
        <header className="navbar bg-base-100 border-b border-base-200 sticky top-0 z-30 px-4 md:px-8">
            <div className="flex-1">
                {/* เอาไอคอนนาฬิกา/เข็มทิศออกแล้ว เหลือแค่ชื่อเว็บ */}
                <NavLink to="/" className="text-xl font-bold text-primary">
                    Kitchen Compass
                </NavLink>
            </div>
            <nav className="flex-none">
                <ul className="menu menu-horizontal px-1 gap-1.5">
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
 