import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

function WidgetCard({ widget }) {
  const renderChart = () => {
    if (widget.type === "bar-chart") {
    
      const data = [
        { name: "Critical", value: widget.data?.critical || 0 },
        { name: "High", value: widget.data?.high || 0 },
        { name: "Medium", value: widget.data?.medium || 0 },
        { name: "Low", value: widget.data?.low || 0 },
      ];
      return (
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      );
    }

    if (widget.type === "chart") {
    
      const data = [
        { name: "Connected", value: widget.data?.connected || 0 },
        { name: "Not Connected", value: widget.data?.notConnected || 0 },
      ];
      const COLORS = ["#0088FE", "#FF8042"];
      return (
        <ResponsiveContainer width="100%" height={150}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={50}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      );
    }

    return <p>{widget.text}</p>;
  };

  return (
    <div className="widget-card">
      <h3>{widget.name}</h3>
      {renderChart()}
    </div>
  );
}

export default WidgetCard;
