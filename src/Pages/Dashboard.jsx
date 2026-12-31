import { useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import ShopNavbar from "../Component/ShopNavbar";

function Dashboard() {
  const { key, pathname } = useLocation();
  const navigation = useNavigationType();
  const scrollRef = useRef(null);
  const positions = useRef({});
  const latest = useRef({ key, navigation, pathname });

  useEffect(() => {
    // Changing a filter gives the same page a new key: keep its position.
    if (latest.current.pathname === pathname) {
      positions.current[key] ??= scrollRef.current.scrollTop;
    }
    latest.current = { key, navigation, pathname };
  }, [key, navigation, pathname]);

  // Every page shares this scroll area. New pages start at the top, and the
  // Back button returns to where you were.
  useEffect(() => {
    const { key, navigation } = latest.current;
    const top = navigation === "POP" ? (positions.current[key] ?? 0) : 0;
    scrollRef.current.scrollTo({ top, behavior: "instant" });
  }, [pathname]);

  return (
    <div
      ref={scrollRef}
      onScroll={(event) => {
        positions.current[key] = event.currentTarget.scrollTop;
      }}
      className="h-screen overflow-y-scroll overflow-x-hidden dashboard bg-[#eceee8]"
    >
      <ShopNavbar />

      {/* Child routes render here */}
      <Outlet />
    </div>
  );
}

export default Dashboard;
