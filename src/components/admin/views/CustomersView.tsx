import React, { useState } from "react";
import { useAdminStore, Customer } from "../AdminStore";
import { Search, Mail, Calendar, DollarSign, Award, ShoppingBag, UserCheck, ArrowLeft } from "lucide-react";

export const CustomersView: React.FC = () => {
  const { customers, orders } = useAdminStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  // Search filter
  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get customer specific orders
  const getCustomerOrders = (email: string) => {
    return orders.filter(o => o.customerEmail.toLowerCase() === email.toLowerCase());
  };

  // Summaries
  const totalSpending = customers.reduce((sum, c) => sum + c.totalSpend, 0);
  const avgSpending = customers.length ? totalSpending / customers.length : 0;
  const topLoyaltyCustomer = [...customers].sort((a,b) => b.loyaltyPoints - a.loyaltyPoints)[0];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {!selectedCustomer ? (
        <>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Customers</h1>
              <p className="text-muted-foreground mt-1">Monitor profiles, purchasing cycles, and loyalty tiers.</p>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search by name, email..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm w-64 shadow-soft"
              />
            </div>
          </div>

          {/* Quick Analytics Row */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="glass dark:glass-dark rounded-2xl p-5 shadow-soft flex items-center gap-4">
              <div className="p-3 bg-rose-gold/10 text-rose-gold rounded-xl">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Average Lifetime Value</p>
                <h3 className="text-xl font-bold text-ink dark:text-white">${avgSpending.toFixed(2)}</h3>
              </div>
            </div>

            <div className="glass dark:glass-dark rounded-2xl p-5 shadow-soft flex items-center gap-4">
              <div className="p-3 bg-gold/10 text-gold rounded-xl">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Loyalty Leader</p>
                <h3 className="text-xl font-bold text-ink dark:text-white truncate max-w-[180px]">
                  {topLoyaltyCustomer?.name || "N/A"} ({topLoyaltyCustomer?.loyaltyPoints || 0} pts)
                </h3>
              </div>
            </div>

            <div className="glass dark:glass-dark rounded-2xl p-5 shadow-soft flex items-center gap-4">
              <div className="p-3 bg-emerald-500/10 text-emerald-600 rounded-xl">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Active Accounts</p>
                <h3 className="text-xl font-bold text-ink dark:text-white">
                  {customers.filter(c => c.status === "active").length} members
                </h3>
              </div>
            </div>
          </div>

          {/* Customer Table */}
          <div className="glass dark:glass-dark rounded-2xl overflow-hidden shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground bg-black/5 dark:bg-white/5">
                    <th className="py-4 px-6">Customer</th>
                    <th className="py-4 px-6">Registered</th>
                    <th className="py-4 px-6">Orders</th>
                    <th className="py-4 px-6">Total Spend</th>
                    <th className="py-4 px-6">Loyalty Points</th>
                    <th className="py-4 px-6 text-right">Profile</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length > 0 ? (
                    filteredCustomers.map(customer => (
                      <tr key={customer.id} className="border-b border-border/50 text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                        <td className="py-4 px-6">
                          <div className="font-semibold text-ink dark:text-white">{customer.name}</div>
                          <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                            <span>{customer.email}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-muted-foreground flex items-center gap-1.5 py-6">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{customer.registered}</span>
                        </td>
                        <td className="py-4 px-6 font-medium text-ink dark:text-white">{customer.ordersCount} orders</td>
                        <td className="py-4 px-6 font-semibold text-ink dark:text-white">${customer.totalSpend.toFixed(2)}</td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1 bg-gold/10 text-gold font-semibold text-xs px-2.5 py-0.5 rounded-full">
                            <Award className="w-3 h-3" />
                            <span>{customer.loyaltyPoints} pts</span>
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button 
                            onClick={() => setSelectedCustomer(customer)}
                            className="text-xs font-semibold text-rose-gold hover:text-rose-gold/80 transition-colors uppercase tracking-wider"
                          >
                            View Activity
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-muted-foreground text-sm">No customers matching search criteria.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Detailed profile view */
        <div className="space-y-6 animate-in slide-in-from-right duration-300">
          <button 
            onClick={() => setSelectedCustomer(null)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-ink dark:hover:text-cream transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Customer List</span>
          </button>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Summary profile card */}
            <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-4">
              <div className="flex flex-col items-center text-center space-y-3 pb-4 border-b border-border/50">
                <div className="w-20 h-20 bg-rose-gold/20 text-rose-gold rounded-full flex items-center justify-center text-3xl font-display font-semibold">
                  {selectedCustomer.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-ink dark:text-white">{selectedCustomer.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedCustomer.email}</p>
                </div>
                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                  selectedCustomer.status === "active" ? "bg-emerald-500/10 text-emerald-600" : "bg-gray-500/10 text-gray-600"
                }`}>
                  {selectedCustomer.status} Account
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Registered Since:</span>
                  <span className="font-semibold text-ink dark:text-white">{selectedCustomer.registered}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Transactions:</span>
                  <span className="font-semibold text-ink dark:text-white">{selectedCustomer.ordersCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lifetime Spent:</span>
                  <span className="font-semibold text-ink dark:text-white">${selectedCustomer.totalSpend.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Accrued Loyalty Points:</span>
                  <span className="font-semibold text-gold inline-flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    {selectedCustomer.loyaltyPoints} points
                  </span>
                </div>
              </div>
            </div>

            {/* Purchase History */}
            <div className="md:col-span-2 glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-4">
              <h3 className="text-lg font-bold text-ink dark:text-cream flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-rose-gold" />
                <span>Purchase History</span>
              </h3>
              
              <div className="space-y-4 overflow-y-auto max-h-[400px]">
                {getCustomerOrders(selectedCustomer.email).length > 0 ? (
                  getCustomerOrders(selectedCustomer.email).map(order => (
                    <div key={order.id} className="border border-border/50 rounded-xl p-4 flex flex-col md:flex-row justify-between gap-4">
                      <div>
                        <div className="font-semibold text-sm text-ink dark:text-white">Order #{order.id}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">Purchased on {order.date}</div>
                        <div className="text-xs text-muted-foreground mt-2 font-medium">
                          {order.items.length} items purchased
                        </div>
                      </div>
                      <div className="text-right flex flex-col justify-between items-end">
                        <span className="font-bold text-sm text-ink dark:text-white">${order.total.toFixed(2)}</span>
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold mt-2 ${
                          order.status === "Completed" ? "bg-emerald-500/10 text-emerald-600" :
                          order.status === "Pending" ? "bg-amber-500/10 text-amber-600" :
                          order.status === "Processing" ? "bg-blue-500/10 text-blue-600" :
                          order.status === "Refunded" ? "bg-purple-500/10 text-purple-600" :
                          "bg-rose-500/10 text-rose-600"
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-muted-foreground text-sm">No historical orders logged for this email.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
