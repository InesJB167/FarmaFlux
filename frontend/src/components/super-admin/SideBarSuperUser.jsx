import { Hospital } from "lucide-react";
import {Link} from "react-router-dom";

function SideBarSuperUser() {
  return (
    <div className="bg-slate-900 h-screen w-1/6">
      <div
        id="logo"
        className="p-5 h-25 border-b-2 border-slate-800 text-white flex justify-center gap-3 "
      >
        <Hospital size={55} color="white" />
        <div>
          <h1 className=" text-xl font-sans font-medium">FarmaFlux</h1>
          <p className=" text-xs font-mono text-slate-400">v1.2.0-INSTABLE</p>
        </div>
      </div>

      <div
        id="menu"
        className="p-5 flex flex-col gap-5 text-white border-b-2 border-slate-800 h-3/4"
      >
        <p className="text-slate-400 font-thin">Front Office</p>
        <Link to="/super-user/">Dashboard</Link>
        <Link to="/super-user/tenant">Tenants</Link>
        <Link to="/super-user/pagamento">Finanças</Link>
        <Link to="/super-user/users">Utilizadores</Link>
      </div>
      <div id="user" className="p-5 flex gap-3 text-white">
        <p id="initials" className="bg-slate-700 p-3 rounded-sm text-center text-sm font-bold">
          IJ
        </p>
        <div className="text-sm">
          <p id="nome-user" >Inês Jobino</p>
          <p id="role" className="font-mono text-slate-400">SUPER-ADMIN</p>
        </div>
      </div>
    </div>
  );
}

export default SideBarSuperUser;
