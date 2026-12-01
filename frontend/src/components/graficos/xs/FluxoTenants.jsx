import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function FluxoTenants() {
  const dados = [
    { mes: "Jan", tenant: 0 },
    { mes: "Feb", tenant: 0 },
    { mes: "Mar", tenant: 0 },
    { mes: "Abr", tenant: 0 },
    { mes: "Mai", tenant: 0 },
    { mes: "Jun", tenant: 0 },
    { mes: "Jul", tenant: 0 },
    { mes: "Ago", tenant: 0 },
    { mes: "Set", tenant: 0 },
    { mes: "Out", tenant: 0 },
    { mes: "Nov", tenant: 0 },
    { mes: "Dez", tenant: 0 },
  ]; //dados de exemplo para o gráfico ,aqui vão as vendas da semana
  return (
    <div className="w-full border-2 border-gray-200 rounded-2  mt-4" >
      <h1 className="border-b-2 border-gray-200 p-2">Evolução de Tenants. Tenants criados mensalmente </h1>
      <div id="grafico" className="w-full h-auto p-5">
        <ResponsiveContainer width="100%" height={250} >
        <AreaChart data={dados}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="mes" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="tenant" stroke="#8884d8" fill="#8884d8" />
        </AreaChart>
      </ResponsiveContainer>
      </div>
      
    </div>
  );
}

export default FluxoTenants;
