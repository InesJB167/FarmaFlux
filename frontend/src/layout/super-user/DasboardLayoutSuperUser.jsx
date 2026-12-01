import NavBarSuperUser from "../../components/super-admin/NavBarSuperUser.jsx";
import Footer from "../../components/Footer.jsx"
import SideBarSuperUser from "../../components/super-admin/SideBarSuperUser.jsx";
import { Outlet, useLocation} from "react-router-dom";

function DashboardLayoutSuperUser() {
    const location = useLocation()
  return (
    <>
      <div className="flex h-screen">
        <SideBarSuperUser />
        <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <NavBarSuperUser />
          <div className="flex-1 min-h-0 p-4 overflow-hidden">
            <div key={location.pathname} className="h-full animate-page-enter">
              <Outlet />
            </div>
          </div>
          <Footer />
        </main>
      </div>
    </>
  );
}

export default DashboardLayoutSuperUser;