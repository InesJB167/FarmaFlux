import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../layout/DashbordLayout.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import PDV from "../pages/PDV.jsx";
import Lotes from "../pages/Lotes.jsx";
import Fornecedores from "../pages/Fornecedores.jsx"
import Relatorios from "../pages/Relatorios.jsx";
import Usuarios from "../pages/Usuarios.jsx";
import Login from "../pages/Login.jsx";
import DashboardLayoutSuperUser from "../layout/super-user/DasboardLayoutSuperUser.jsx";
import DashboardSuperUser from "../pages/super-admin/DashboardSuperUser.jsx";
import Tenants from "../pages/super-admin/Tenants.jsx";
import PagamentoSuperUser from "../pages/super-admin/PagamentoSuperUser.jsx";
import Users from "../pages/super-admin/Users.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth" element={<Login/>}></Route>
      <Route path="/super-user" element={<DashboardLayoutSuperUser/>}>
        <Route index element={<DashboardSuperUser/>}></Route>
        <Route path="tenant" element={<Tenants/>}></Route>
        <Route path="pagamento" element={<PagamentoSuperUser/>}></Route>
        <Route path="users" element={<Users/>}></Route>
      </Route>
      <Route path="/" element={<DashboardLayout/>}>
        <Route index element={<Dashboard/>}></Route>
        <Route path="pdv-terminal" element={<PDV/>}></Route>
        <Route path="stock" element={<Lotes/>}></Route>
        <Route path="fornecedores" element={<Fornecedores/>}></Route>
        <Route path="relatorios" element={<Relatorios/>}></Route>
        <Route path="usuarios" element={<Usuarios/>}></Route>
      </Route>
    </Routes>
  );
}
