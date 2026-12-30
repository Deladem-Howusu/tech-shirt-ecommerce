import { Outlet } from "react-router-dom";
import { useState } from "react";
import ShopNavbar from "../Component/ShopNavbar";

function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="h-screen overflow-scroll dashboard bg-[#121212]">
      <ShopNavbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Child routes render here */}
      <Outlet context={{ searchQuery, setSearchQuery }} />
    </div>
  );
}

export default Dashboard;
