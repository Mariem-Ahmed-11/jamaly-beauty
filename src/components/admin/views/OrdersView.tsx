import React, { useState } from "react";
import { useAdminStore, Order } from "../AdminStore";
import { 
  Search, 
  Eye, 
  Printer, 
  RotateCcw, 
  XCircle, 
  CheckCircle,
  FileText,
  Lock,
  ArrowLeft,
  ChevronDown
} from "lucide-react";
import { toast } from "sonner";

export const OrdersView: React.FC = () => {
  const { 
    orders, 
    products, 
    updateOrderStatus, 
    refundOrder, 
    cancelOrder,
    activeRole 
  } = useAdminStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);

  // Check Permissions
  const canModifyOrder = activeRole === "Super Admin" || activeRole === "Manager";

  // Filtered Orders
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.includes(searchTerm) || 
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getProductDetails = (productId: string) => {
    return products.find(p => p.id === productId);
  };

  const handleUpdateStatus = (id: string, status: Order["status"]) => {
    if (!canModifyOrder) {
      toast.error("Access Denied: Customer Support roles cannot modify order statuses.");
      return;
    }
    updateOrderStatus(id, status);
    toast.success(`Order #${id} status updated to ${status}.`);
    // update current selected view
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder(prev => prev ? { ...prev, status } : null);
    }
  };

  const handleRefund = (id: string) => {
    if (!canModifyOrder) {
      toast.error("Access Denied: Customer Support roles cannot refund orders.");
      return;
    }
    refundOrder(id);
    toast.success(`Refund processed for Order #${id}.`);
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder(prev => prev ? { ...prev, status: "Refunded" } : null);
    }
  };

  const handleCancel = (id: string) => {
    if (!canModifyOrder) {
      toast.error("Access Denied: Customer Support roles cannot cancel orders.");
      return;
    }
    cancelOrder(id);
    toast.success(`Order #${id} cancelled.`);
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder(prev => prev ? { ...prev, status: "Cancelled" } : null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 print:bg-white print:text-black">
      {/* Print-only Invoice container */}
      {isInvoiceOpen && selectedOrder && (
        <div className="hidden print:block fixed inset-0 bg-white p-8 z-[9999] text-black text-sm">
          <div className="flex justify-between items-start border-b pb-6">
            <div>
              <h1 className="text-2xl font-bold font-display uppercase tracking-wider">Jamaly Beauty Suite</h1>
              <p className="text-xs text-gray-500">Luxury Beauty Atelier</p>
              <p className="text-xs text-gray-500">Cairo, Egypt | support@jamaly.com</p>
            </div>
            <div className="text-right">
              <h2 className="text-xl font-bold">INVOICE</h2>
              <p className="text-xs text-gray-500">Order Ref: #{selectedOrder.id}</p>
              <p className="text-xs text-gray-500">Date: {selectedOrder.date}</p>
            </div>
          </div>

          <div className="my-8 grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-xs uppercase text-gray-400">Bill To:</h3>
              <p className="font-bold">{selectedOrder.customerName}</p>
              <p className="text-gray-500">{selectedOrder.customerEmail}</p>
            </div>
            <div className="text-right">
              <h3 className="font-semibold text-xs uppercase text-gray-400">Payment Status:</h3>
              <p className="font-bold text-uppercase">{selectedOrder.status}</p>
            </div>
          </div>

          <table className="w-full my-8 border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200 text-left font-semibold text-xs uppercase text-gray-400">
                <th className="py-2">Item</th>
                <th className="py-2 text-center">Qty</th>
                <th className="py-2 text-right">Price</th>
                <th className="py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {selectedOrder.items.map(item => {
                const prod = getProductDetails(item.productId);
                return (
                  <tr key={item.productId} className="border-b border-gray-100">
                    <td className="py-2">
                      <p className="font-medium">{prod?.name_en || item.productId}</p>
                      <p className="text-xs text-gray-400">{prod?.sku}</p>
                    </td>
                    <td className="py-2 text-center">{item.quantity}</td>
                    <td className="py-2 text-right">${item.priceAtPurchase.toFixed(2)}</td>
                    <td className="py-2 text-right">${(item.priceAtPurchase * item.quantity).toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="flex justify-end mt-8">
            <div className="w-64 space-y-2 text-right">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Subtotal:</span>
                <span>${(selectedOrder.total / 1.14).toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Tax (14% VAT):</span>
                <span>${(selectedOrder.total - (selectedOrder.total / 1.14)).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Grand Total:</span>
                <span>${selectedOrder.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center text-xs text-gray-400 border-t pt-4">
            Thank you for shopping at Jamaly Beauty Suite.
          </div>
        </div>
      )}

      {/* Screen Layout */}
      {!selectedOrder ? (
        <>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Orders</h1>
              <p className="text-muted-foreground mt-1">Manage client transactions and invoice fulfillment.</p>
            </div>
            
            {/* Search and Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search order #, customer..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm w-64 shadow-soft"
                />
              </div>

              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm shadow-soft cursor-pointer text-ink dark:text-cream"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>
          </div>

          {/* Orders Table */}
          <div className="glass dark:glass-dark rounded-2xl overflow-hidden shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground bg-black/5 dark:bg-white/5">
                    <th className="py-4 px-6">Order</th>
                    <th className="py-4 px-6">Customer</th>
                    <th className="py-4 px-6">Date</th>
                    <th className="py-4 px-6">Total</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                      <tr key={order.id} className="border-b border-border/50 text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                        <td className="py-4 px-6 font-semibold text-ink dark:text-white">#{order.id}</td>
                        <td className="py-4 px-6">
                          <div className="font-medium text-ink dark:text-white">{order.customerName}</div>
                          <div className="text-xs text-muted-foreground">{order.customerEmail}</div>
                        </td>
                        <td className="py-4 px-6 text-muted-foreground">{order.date}</td>
                        <td className="py-4 px-6 font-semibold text-ink dark:text-white">${order.total.toFixed(2)}</td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            order.status === "Completed" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                            order.status === "Processing" ? "bg-blue-500/10 text-blue-600 dark:text-blue-400" :
                            order.status === "Pending" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" :
                            order.status === "Refunded" ? "bg-purple-500/10 text-purple-600 dark:text-purple-400" :
                            "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button 
                            onClick={() => setSelectedOrder(order)}
                            className="p-1.5 hover:bg-rose-gold/10 text-rose-gold rounded-lg transition-colors inline-flex items-center gap-1.5 text-xs font-medium"
                          >
                            <Eye className="w-4 h-4" />
                            <span>Details</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-muted-foreground text-sm">No orders found matching the filter criteria.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Order Details Page Layout */
        <div className="space-y-6 animate-in slide-in-from-right duration-300">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => { setSelectedOrder(null); setIsInvoiceOpen(false); }}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-ink dark:hover:text-cream transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Orders</span>
            </button>
            <div className="flex gap-2">
              <button 
                onClick={() => { setIsInvoiceOpen(true); setTimeout(handlePrint, 300); }}
                className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-all shadow-soft text-ink dark:text-cream"
              >
                <Printer className="w-4 h-4" />
                <span>Print Invoice</span>
              </button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Items Summary card */}
            <div className="md:col-span-2 space-y-6">
              <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-4">
                <div className="flex items-center justify-between border-b pb-4">
                  <h3 className="text-lg font-bold text-ink dark:text-cream">Order items</h3>
                  <span className="text-xs text-muted-foreground">Reference: #{selectedOrder.id}</span>
                </div>
                
                <div className="divide-y divide-border/50">
                  {selectedOrder.items.map(item => {
                    const prod = getProductDetails(item.productId);
                    return (
                      <div key={item.productId} className="py-4 flex gap-4 items-center justify-between">
                        <div className="flex gap-3 items-center">
                          <div className="w-12 h-12 bg-cream dark:bg-ink rounded-lg border border-border overflow-hidden flex items-center justify-center">
                            {prod?.image ? (
                              <img src={prod.image} alt={prod.name_en} className="w-full h-full object-cover" />
                            ) : (
                              <FileText className="w-6 h-6 text-muted-foreground" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-ink dark:text-white">{prod?.name_en || item.productId}</h4>
                            <p className="text-xs text-muted-foreground">SKU: {prod?.sku || "N/A"}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-sm text-ink dark:text-white">${(item.priceAtPurchase * item.quantity).toFixed(2)}</div>
                          <div className="text-xs text-muted-foreground">${item.priceAtPurchase.toFixed(2)} x {item.quantity}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Subtotals */}
                <div className="border-t pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${(selectedOrder.total / 1.14).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tax (14% VAT)</span>
                    <span>${(selectedOrder.total - (selectedOrder.total / 1.14)).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-ink dark:text-white pt-2 border-t border-border/50">
                    <span>Total</span>
                    <span>${selectedOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Status and Customer Details card */}
            <div className="space-y-6">
              {/* Order Status Controller */}
              <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-4">
                <h3 className="font-bold text-ink dark:text-cream">Transaction State</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Current Status</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      selectedOrder.status === "Completed" ? "bg-emerald-500/10 text-emerald-600" :
                      selectedOrder.status === "Pending" ? "bg-amber-500/10 text-amber-600" :
                      selectedOrder.status === "Processing" ? "bg-blue-500/10 text-blue-600" :
                      selectedOrder.status === "Refunded" ? "bg-purple-500/10 text-purple-600" :
                      "bg-rose-500/10 text-rose-600"
                    }`}>
                      {selectedOrder.status}
                    </span>
                  </div>

                  {/* Actions wrapper */}
                  <div className="border-t border-border/50 pt-4 space-y-2">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider block font-semibold">Change Status</span>
                    
                    {!canModifyOrder && (
                      <div className="text-xs text-amber-600 dark:text-amber-400 bg-amber-500/10 p-3 rounded-lg flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Support roles have restricted action rights.</span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => handleUpdateStatus(selectedOrder.id, "Processing")}
                        disabled={!canModifyOrder || selectedOrder.status === "Completed" || selectedOrder.status === "Cancelled" || selectedOrder.status === "Refunded"}
                        className="py-2 border border-border hover:bg-black/5 dark:hover:bg-white/5 rounded-xl text-xs font-semibold transition disabled:opacity-50 text-ink dark:text-cream"
                      >
                        Process Order
                      </button>
                      <button 
                        onClick={() => handleUpdateStatus(selectedOrder.id, "Completed")}
                        disabled={!canModifyOrder || selectedOrder.status === "Completed" || selectedOrder.status === "Cancelled" || selectedOrder.status === "Refunded"}
                        className="py-2 bg-ink text-cream hover:bg-ink/90 rounded-xl text-xs font-semibold transition disabled:opacity-50 dark:bg-cream dark:text-ink"
                      >
                        Complete Order
                      </button>
                    </div>

                    <div className="border-t border-border/50 pt-2 flex gap-2">
                      <button 
                        onClick={() => handleRefund(selectedOrder.id)}
                        disabled={!canModifyOrder || selectedOrder.status === "Refunded" || selectedOrder.status === "Cancelled"}
                        className="flex-1 py-2 border border-destructive/20 text-destructive hover:bg-destructive/5 rounded-xl text-xs font-semibold transition disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Refund Order</span>
                      </button>
                      <button 
                        onClick={() => handleCancel(selectedOrder.id)}
                        disabled={!canModifyOrder || selectedOrder.status === "Completed" || selectedOrder.status === "Cancelled" || selectedOrder.status === "Refunded"}
                        className="flex-1 py-2 border border-red-600/20 text-red-600 hover:bg-red-600/5 rounded-xl text-xs font-semibold transition disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Cancel Order</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Profile card */}
              <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-4">
                <h3 className="font-bold text-ink dark:text-cream">Customer Profile</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Name</div>
                    <div className="font-semibold text-ink dark:text-white">{selectedOrder.customerName}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Email</div>
                    <div className="text-ink dark:text-cream">{selectedOrder.customerEmail}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Order Date</div>
                    <div className="text-ink dark:text-cream">{selectedOrder.date}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
