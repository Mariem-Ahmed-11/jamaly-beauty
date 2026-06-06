import React from "react";
import { useAdminStore } from "../AdminStore";
import { BarChart3, Download, FileText, TrendingUp, DollarSign, Calendar } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area } from "recharts";
import { toast } from "sonner";

export const ReportsView: React.FC = () => {
  const { orders, products, customers } = useAdminStore();

  // Custom downloads / Exports generator
  const exportToCSV = () => {
    let csvContent = "Order ID,Customer Name,Customer Email,Date,Total Amount,Status\n";
    orders.forEach(o => {
      csvContent += `${o.id},"${o.customerName}",${o.customerEmail},${o.date},${o.total},${o.status}\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `jamaly_orders_report_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("CSV report exported and downloaded!");
  };

  const exportToExcel = () => {
    let excelContent = "Product ID\tName (English)\tSKU\tCategory\tPrice (USD)\tStock Level\tStatus\n";
    products.forEach(p => {
      excelContent += `${p.id}\t${p.name_en}\t${p.sku}\t${p.category}\t${p.price}\t${p.stock}\t${p.status}\n`;
    });

    const blob = new Blob([excelContent], { type: "application/vnd.ms-excel;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `jamaly_catalog_report_${new Date().toISOString().split("T")[0]}.xls`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Excel sheet exported and downloaded!");
  };

  const exportToPDF = () => {
    // Generate text-formatted PDF report
    let pdfText = "==================================================\n";
    pdfText += "           JAMALY BEAUTY SUITE ANALYTICS          \n";
    pdfText += "==================================================\n";
    pdfText += `Generated on: ${new Date().toLocaleString()}\n\n`;
    pdfText += `Total Registered Customers: ${customers.length}\n`;
    pdfText += `Total Catalog Items: ${products.length}\n`;
    pdfText += `Total Sales Logged: ${orders.length}\n`;
    pdfText += `Completed Order revenue: $${orders.filter(o => o.status === "Completed").reduce((sum, o) => sum + o.total, 0).toFixed(2)}\n\n`;
    pdfText += "--------------------------------------------------\n";
    pdfText += "RECENT CUSTOMER TRANSACTIONS\n";
    pdfText += "--------------------------------------------------\n";
    
    orders.forEach(o => {
      pdfText += `Order #${o.id} - ${o.customerName} - $${o.total.toFixed(2)} - Status: ${o.status}\n`;
    });
    
    pdfText += "\n=======================END========================\n";

    const blob = new Blob([pdfText], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `jamaly_business_summary_${new Date().toISOString().split("T")[0]}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Text executive report downloaded!");
  };

  const chartData = [
    { month: "Jan", sales: 4000, organic: 2400 },
    { month: "Feb", sales: 3000, organic: 1398 },
    { month: "Mar", sales: 2000, organic: 9800 },
    { month: "Apr", sales: 2780, organic: 3908 },
    { month: "May", sales: 1890, organic: 4800 },
    { month: "Jun", sales: 2390, organic: 3800 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Executive Reports</h1>
          <p className="text-muted-foreground mt-1">Audit sales velocity, inventory depletion, and export records.</p>
        </div>

        {/* Download action menu */}
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 border border-border bg-background rounded-xl text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition shadow-soft text-ink dark:text-cream"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          
          <button 
            onClick={exportToExcel}
            className="flex items-center gap-2 px-4 py-2 border border-border bg-background rounded-xl text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition shadow-soft text-ink dark:text-cream"
          >
            <Download className="w-4 h-4" />
            <span>Export Excel</span>
          </button>

          <button 
            onClick={exportToPDF}
            className="flex items-center gap-2 px-4 py-2 bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 rounded-xl text-sm font-semibold transition shadow-soft"
          >
            <FileText className="w-4 h-4" />
            <span>Export PDF Summary</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-4">
          <h3 className="text-lg font-bold text-ink dark:text-cream">Conversion Channels Analytics</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <XAxis dataKey="month" stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="sales" stackId="1" stroke="var(--color-ring)" fill="var(--color-accent)" fillOpacity={0.2} />
                <Area type="monotone" dataKey="organic" stackId="1" stroke="var(--color-gold)" fill="var(--color-blush-deep)" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown side panel */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-ink dark:text-cream">Consolidated Auditing</h3>
            <p className="text-sm text-muted-foreground">Select a report format above to download live ledger data of Jamaly Beauty Suite.</p>
          </div>

          <div className="space-y-3 pt-6 border-t border-border/50">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">CSV Download size:</span>
              <span className="font-semibold text-ink dark:text-white">~1.2 KB</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Catalog Excel size:</span>
              <span className="font-semibold text-ink dark:text-white">~2.4 KB</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">PDF summary:</span>
              <span className="font-semibold text-ink dark:text-white">Formatted ASCII .txt</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
