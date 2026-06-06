import React from "react";
import { useAdminStore } from "../AdminStore";
import { 
  DollarSign, 
  ShoppingBag, 
  Tag, 
  Users, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  Sparkles,
  ArrowUpRight,
  PackageCheck
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  CartesianGrid 
} from "recharts";

interface DashboardViewProps {
  onNavigateTab: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigateTab }) => {
  const { products, orders, customers } = useAdminStore();

  // Dynamic calculations
  const totalRevenue = orders
    .filter(o => o.status === "Completed")
    .reduce((sum, o) => sum + o.total, 0);

  // Add dummy base revenues for charts
  const baseRevenue = 15420; 
  const displayRevenue = baseRevenue + totalRevenue;

  const totalOrders = orders.length;
  const totalProducts = products.length;
  const totalCustomers = customers.length;
  
  const pendingOrders = orders.filter(o => o.status === "Pending").length;
  const completedOrders = orders.filter(o => o.status === "Completed").length;
  
  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock <= 5).length;
  const outOfStockProducts = products.filter(p => p.stock === 0).length;

  // Formatting currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
  };

  // Chart Data
  const monthlyRevenueData = [
    { name: "Jan", revenue: 4200 },
    { name: "Feb", revenue: 5100 },
    { name: "Mar", revenue: 4800 },
    { name: "Apr", revenue: 6400 },
    { name: "May", revenue: 8500 },
    { name: "Jun", revenue: 8500 + totalRevenue },
  ];

  const salesData = [
    { name: "Mon", sales: 12 },
    { name: "Tue", sales: 19 },
    { name: "Wed", sales: 15 },
    { name: "Thu", sales: 22 },
    { name: "Fri", sales: 30 },
    { name: "Sat", sales: 25 },
    { name: "Sun", sales: orders.filter(o => o.date === new Date().toISOString().split("T")[0]).length + 10 },
  ];

  const customerGrowthData = [
    { name: "Jan", count: 120 },
    { name: "Feb", count: 165 },
    { name: "Mar", count: 210 },
    { name: "Apr", count: 290 },
    { name: "May", count: 380 },
    { name: "Jun", count: 380 + totalCustomers },
  ];

  // Top products calculation
  const productSalesCount: Record<string, number> = {};
  orders.forEach(o => {
    o.items.forEach(item => {
      productSalesCount[item.productId] = (productSalesCount[item.productId] || 0) + item.quantity;
    });
  });

  const topProductsData = Object.entries(productSalesCount)
    .map(([id, qty]) => {
      const p = products.find(prod => prod.id === id);
      return {
        name: p?.name_en || id,
        value: qty,
      };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, 4);

  // If no sales, fill with mock top products
  if (topProductsData.length === 0) {
    topProductsData.push(
      { name: "Rose Velvet Lipstick", value: 45 },
      { name: "Radiance Glow Serum", value: 38 },
      { name: "Atelier Eyeshadow Palette", value: 28 },
      { name: "Jamaly Rose Perfume", value: 18 }
    );
  }

  const COLORS = ["#7408535", "#D4AF37", "#2B2B2B", "#F4D6CC"];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Quick Overview Title */}
      <div>
        <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Atelier Analytics</h1>
        <p className="text-muted-foreground mt-1">Real-time health report of Jamaly Beauty Suite.</p>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Revenue */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft hover:shadow-luxury transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 text-ink dark:text-cream group-hover:scale-110 transition-transform duration-300">
            <DollarSign className="w-24 h-24" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Revenue</span>
            <div className="p-2 bg-rose-gold/10 rounded-lg text-rose-gold">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-sans tracking-tight text-ink dark:text-white">{formatCurrency(displayRevenue)}</h3>
            <div className="flex items-center mt-2 text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+18.4% vs last month</span>
            </div>
          </div>
        </div>

        {/* Total Orders */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft hover:shadow-luxury transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 text-ink dark:text-cream group-hover:scale-110 transition-transform duration-300">
            <ShoppingBag className="w-24 h-24" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Orders</span>
            <div className="p-2 bg-gold/10 rounded-lg text-gold">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-sans tracking-tight text-ink dark:text-white">{totalOrders}</h3>
            <div className="flex items-center mt-2 text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+12.1% new transactions</span>
            </div>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className={`glass dark:glass-dark rounded-2xl p-6 shadow-soft hover:shadow-luxury transition-all duration-300 relative overflow-hidden group border-l-4 ${
          lowStockProducts > 0 || outOfStockProducts > 0 ? "border-l-destructive" : "border-l-rose-gold"
        }`}>
          <div className="absolute top-0 right-0 p-3 opacity-10 text-ink dark:text-cream group-hover:scale-110 transition-transform duration-300">
            <AlertTriangle className="w-24 h-24" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Inventory Warnings</span>
            <div className={`p-2 rounded-lg ${
              lowStockProducts > 0 || outOfStockProducts > 0 ? "bg-destructive/10 text-destructive" : "bg-emerald-500/10 text-emerald-500"
            }`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-sans tracking-tight text-ink dark:text-white">
              {lowStockProducts + outOfStockProducts}
            </h3>
            <div className="flex items-center mt-2 text-sm text-muted-foreground">
              <span className="font-semibold text-destructive">{outOfStockProducts}</span>&nbsp;out of stock,&nbsp;
              <span className="font-semibold text-amber-500">{lowStockProducts}</span>&nbsp;low stock
            </div>
          </div>
        </div>

        {/* Total Customers */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft hover:shadow-luxury transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 text-ink dark:text-cream group-hover:scale-110 transition-transform duration-300">
            <Users className="w-24 h-24" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Customers</span>
            <div className="p-2 bg-ink/10 dark:bg-cream/10 rounded-lg text-ink dark:text-cream">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-3xl font-bold font-sans tracking-tight text-ink dark:text-white">{totalCustomers}</h3>
            <div className="flex items-center mt-2 text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>+22.5% user acquisition</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights & Predictions Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-ink via-ink/95 to-rose-gold/90 p-6 md:p-8 text-white shadow-luxury">
        <div className="absolute -right-10 -bottom-10 opacity-10 blur-md pointer-events-none">
          <Sparkles className="w-64 h-64 text-gold" />
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-gold/20 text-gold px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-gold/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Jamaly AI Insights</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-cream">Automated Forecast & Actions</h2>
            <p className="text-gray-300 text-sm max-w-2xl">
              Based on recent purchase velocity, customer reviews, and marketing campaign click-through rates.
            </p>
          </div>
        </div>

        <div className="grid gap-6 mt-6 md:grid-cols-3">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gold uppercase tracking-wider">Revenue Forecast</span>
              <ArrowUpRight className="w-4 h-4 text-gold" />
            </div>
            <p className="text-sm font-medium text-gray-200">
              Sales are projected to rise by <strong className="text-white">+14.2% ($8,920.00)</strong> in June, driven by strong skincare interest.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gold uppercase tracking-wider">Inventory Prediction</span>
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-sm font-medium text-gray-200">
              <strong className="text-white">Rose Velvet Lipstick</strong> will sell out in 6 days if not restocked. (Velocity is 4.2 units/day).
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gold uppercase tracking-wider">Best Seller Alert</span>
              <PackageCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-sm font-medium text-gray-200">
              Skincare campaign is driving a <strong className="text-white">3.1x boost</strong> on <strong className="text-white">Radiance Glow Serum</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Main Charts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Revenue Area Chart */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-ink dark:text-cream">Revenue Progress</h3>
              <p className="text-xs text-muted-foreground">Monthly revenue curve (USD)</p>
            </div>
            <span className="text-xs text-rose-gold font-semibold uppercase tracking-wider">6 Month Curve</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-ring)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--color-ring)" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip 
                  contentStyle={{ background: "rgba(255, 255, 255, 0.9)", border: "1px solid #e2e8f0", borderRadius: "12px", color: "#2B2B2B" }}
                  formatter={(value) => [`$${value}`, "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="var(--color-ring)" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales Activity Bar Chart */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-ink dark:text-cream">Sales Volume</h3>
              <p className="text-xs text-muted-foreground">Weekly order counts</p>
            </div>
            <span className="text-xs text-gold font-semibold uppercase tracking-wider">Weekly Activity</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ background: "rgba(255, 255, 255, 0.9)", border: "1px solid #e2e8f0", borderRadius: "12px", color: "#2B2B2B" }}
                  formatter={(value) => [value, "Orders"]}
                />
                <Bar dataKey="sales" fill="var(--color-gold)" radius={[4, 4, 0, 0]} barSize={25} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Growth Line Chart */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-ink dark:text-cream">Customer Base</h3>
              <p className="text-xs text-muted-foreground">Total registered customers growth</p>
            </div>
            <span className="text-xs text-ink dark:text-cream font-semibold uppercase tracking-wider">User Growth</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={customerGrowthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ background: "rgba(255, 255, 255, 0.9)", border: "1px solid #e2e8f0", borderRadius: "12px", color: "#2B2B2B" }}
                  formatter={(value) => [value, "Customers"]}
                />
                <Line type="monotone" dataKey="count" stroke="var(--color-ink)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products Pie Chart */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-ink dark:text-cream">Product Performance</h3>
              <p className="text-xs text-muted-foreground">Sales distribution by product</p>
            </div>
            <span className="text-xs text-rose-gold font-semibold uppercase tracking-wider">Top Sellers</span>
          </div>
          <div className="h-72 flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="w-1/2 h-full min-h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={topProductsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {topProductsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [value, "Qty Sold"]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-col gap-2 w-full md:w-1/2">
              {topProductsData.map((entry, index) => (
                <div key={entry.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                    <span className="font-medium text-ink dark:text-gray-300 truncate max-w-[150px]">{entry.name}</span>
                  </div>
                  <span className="font-semibold text-muted-foreground">{entry.value} Sold</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-ink dark:text-cream">Recent Transaction Log</h3>
            <p className="text-xs text-muted-foreground">Newly received customer orders</p>
          </div>
          <button 
            onClick={() => onNavigateTab("orders")}
            className="text-xs font-semibold text-rose-gold hover:text-rose-gold/80 transition-colors uppercase tracking-wider flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="border-b border-border/50 text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-semibold text-ink dark:text-white">#{order.id}</td>
                  <td className="py-3 px-4 text-muted-foreground">{order.customerName}</td>
                  <td className="py-3 px-4 text-muted-foreground">{order.date}</td>
                  <td className="py-3 px-4 font-semibold text-ink dark:text-white">${order.total.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      order.status === "Completed" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                      order.status === "Processing" ? "bg-blue-500/10 text-blue-600 dark:text-blue-400" :
                      order.status === "Pending" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" :
                      order.status === "Refunded" ? "bg-purple-500/10 text-purple-600 dark:text-purple-400" :
                      "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                    }`}>
                      {order.status === "Completed" && <CheckCircle className="w-3 h-3" />}
                      {order.status === "Pending" && <Clock className="w-3 h-3" />}
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
