import React, { createContext, useContext, useState, useEffect } from "react";
import { PRODUCTS, Product as BaseProduct, CATEGORIES } from "@/lib/products";

// Extend product to include fields needed for Admin dashboard
export interface AdminProduct extends BaseProduct {
  sku: string;
  brand: string;
  status: "active" | "draft";
  variants: { name: string; values: string[] }[];
}

export interface OrderItem {
  productId: string;
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  total: number;
  date: string;
  status: "Pending" | "Processing" | "Completed" | "Cancelled" | "Refunded";
  items: OrderItem[];
}

export interface Review {
  id: string;
  customerName: string;
  productName: string;
  productId: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  date: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  totalSpend: number;
  ordersCount: number;
  loyaltyPoints: number;
  registered: string;
  status: "active" | "inactive";
}

export interface Coupon {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minSpend: number;
  expiry: string;
  status: "active" | "expired";
  usages: number;
}

export interface Campaign {
  id: string;
  name: string;
  channel: "Email" | "Social" | "Search" | "Influencer";
  status: "Active" | "Paused" | "Completed";
  budget: number;
  spent: number;
  clicks: number;
  conversions: number;
}

export interface Notification {
  id: string;
  type: "order" | "review" | "stock" | "refund";
  text: string;
  date: string;
  read: boolean;
}

export type AdminRole = "Super Admin" | "Manager" | "Customer Support";

export interface StoreSettings {
  storeName: string;
  currency: "USD" | "SAR" | "AED" | "EGP";
  language: "en" | "ar";
  shippingFlatRate: number;
  taxRate: number;
  twoFactorAuth: boolean;
}

interface AdminStoreContextType {
  products: AdminProduct[];
  orders: Order[];
  reviews: Review[];
  customers: Customer[];
  coupons: Coupon[];
  campaigns: Campaign[];
  notifications: Notification[];
  settings: StoreSettings;
  activeRole: AdminRole;
  setActiveRole: (role: AdminRole) => void;
  // CRUD Actions
  addProduct: (product: Omit<AdminProduct, "id">) => void;
  updateProduct: (id: string, product: Partial<AdminProduct>) => void;
  deleteProduct: (id: string) => void;
  duplicateProduct: (id: string) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  refundOrder: (id: string) => void;
  cancelOrder: (id: string) => void;
  approveReview: (id: string) => void;
  rejectReview: (id: string) => void;
  deleteReview: (id: string) => void;
  addCoupon: (coupon: Omit<Coupon, "id" | "usages">) => void;
  deleteCoupon: (id: string) => void;
  addCampaign: (campaign: Omit<Campaign, "id" | "spent" | "clicks" | "conversions">) => void;
  updateSettings: (settings: StoreSettings) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  triggerMockNotification: (type: Notification["type"], text: string) => void;
}

const AdminStoreContext = createContext<AdminStoreContextType | undefined>(undefined);

export const AdminStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // 1. Seed Products
  const [products, setProducts] = useState<AdminProduct[]>(() => {
    return PRODUCTS.map((p, idx) => ({
      ...p,
      sku: `JAM-${p.category.toUpperCase().substring(0, 3)}-${p.id.toUpperCase().substring(0, 4)}`,
      brand: idx % 2 === 0 ? "Jamaly Atelier" : "Jamaly Skin",
      status: p.stock > 0 ? "active" : "draft",
      variants: p.category === "makeup" 
        ? [{ name: "Color", values: ["Rose", "Nude", "Velvet"] }]
        : p.category === "perfumes"
        ? [{ name: "Size", values: ["50ml", "100ml"] }]
        : [],
    }));
  });

  // 2. Seed Orders
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "1001",
      customerName: "Sara Ahmed",
      customerEmail: "sara@gmail.com",
      total: 145,
      date: "2026-06-05",
      status: "Completed",
      items: [{ productId: "rose-eau-de-parfum", quantity: 1, priceAtPurchase: 145 }],
    },
    {
      id: "1002",
      customerName: "Nour El-Din",
      customerEmail: "nour@outlook.com",
      total: 76,
      date: "2026-06-05",
      status: "Pending",
      items: [{ productId: "rose-velvet-lipstick", quantity: 2, priceAtPurchase: 38 }],
    },
    {
      id: "1003",
      customerName: "Fatma Ali",
      customerEmail: "fatma.ali@hotmail.com",
      total: 128,
      date: "2026-06-06",
      status: "Processing",
      items: [{ productId: "couture-brush-set", quantity: 1, priceAtPurchase: 128 }],
    },
    {
      id: "1004",
      customerName: "Yasmine Kamel",
      customerEmail: "yasmine.k@gmail.com",
      total: 222,
      date: "2026-06-06",
      status: "Refunded",
      items: [
        { productId: "radiance-serum", quantity: 2, priceAtPurchase: 68 },
        { productId: "silk-veil-foundation", quantity: 1, priceAtPurchase: 56 },
      ],
    },
    {
      id: "1005",
      customerName: "Mariam Hassan",
      customerEmail: "mariam.h@yahoo.com",
      total: 38,
      date: "2026-06-06",
      status: "Cancelled",
      items: [{ productId: "rose-velvet-lipstick", quantity: 1, priceAtPurchase: 38 }],
    },
    {
      id: "1006",
      customerName: "Laila Mahmoud",
      customerEmail: "laila.m@gmail.com",
      total: 196,
      date: "2026-06-06",
      status: "Pending",
      items: [
        { productId: "radiance-serum", quantity: 1, priceAtPurchase: 68 },
        { productId: "couture-brush-set", quantity: 1, priceAtPurchase: 128 },
      ],
    },
  ]);

  // 3. Seed Reviews
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "r1",
      customerName: "Sara Ahmed",
      productName: "Rose Velvet Lipstick",
      productId: "rose-velvet-lipstick",
      rating: 5,
      comment: "The Rose Velvet Lipstick is stunning! Long-lasting and beautifully hydrating. Recommended!",
      status: "approved",
      date: "2026-06-05",
    },
    {
      id: "r2",
      customerName: "Fatma Ali",
      productName: "Couture 12-Piece Brush Set",
      productId: "couture-brush-set",
      rating: 4,
      comment: "Great brush set, bristles are very soft and blend eyeshadows beautifully.",
      status: "pending",
      date: "2026-06-06",
    },
    {
      id: "r3",
      customerName: "Yasmine Kamel",
      productName: "Radiance Glow Serum",
      productId: "radiance-serum",
      rating: 2,
      comment: "The packaging was elegant, but this serum broke me out after 3 days. Disappointed.",
      status: "pending",
      date: "2026-06-06",
    },
  ]);

  // 4. Seed Customers (derived + static)
  const [customers, setCustomers] = useState<Customer[]>([
    { id: "c1", name: "Sara Ahmed", email: "sara@gmail.com", totalSpend: 450, ordersCount: 4, loyaltyPoints: 450, registered: "2026-01-15", status: "active" },
    { id: "c2", name: "Nour El-Din", email: "nour@outlook.com", totalSpend: 180, ordersCount: 2, loyaltyPoints: 180, registered: "2026-03-22", status: "active" },
    { id: "c3", name: "Fatma Ali", email: "fatma.ali@hotmail.com", totalSpend: 320, ordersCount: 3, loyaltyPoints: 320, registered: "2026-02-10", status: "active" },
    { id: "c4", name: "Yasmine Kamel", email: "yasmine.k@gmail.com", totalSpend: 540, ordersCount: 5, loyaltyPoints: 540, registered: "2025-11-05", status: "active" },
    { id: "c5", name: "Mariam Hassan", email: "mariam.h@yahoo.com", totalSpend: 120, ordersCount: 1, loyaltyPoints: 120, registered: "2026-04-01", status: "active" },
    { id: "c6", name: "Laila Mahmoud", email: "laila.m@gmail.com", totalSpend: 196, ordersCount: 1, loyaltyPoints: 196, registered: "2026-05-18", status: "active" },
  ]);

  // 5. Seed Coupons
  const [coupons, setCoupons] = useState<Coupon[]>([
    { id: "cp1", code: "BEAUTY20", type: "percentage", value: 20, minSpend: 50, expiry: "2026-12-31", status: "active", usages: 145 },
    { id: "cp2", code: "WELCOME10", type: "fixed", value: 10, minSpend: 30, expiry: "2026-08-31", status: "active", usages: 312 },
    { id: "cp3", code: "GOLDENHOUR", type: "percentage", value: 15, minSpend: 100, expiry: "2026-05-31", status: "expired", usages: 42 },
  ]);

  // 6. Seed Campaigns
  const [campaigns, setCampaigns] = useState<Campaign[]>([
    { id: "cmp1", name: "Summer Radiance Newsletter", channel: "Email", status: "Active", budget: 500, spent: 420, clicks: 1240, conversions: 182 },
    { id: "cmp2", name: "Instagram Gold Glow Video", channel: "Social", status: "Active", budget: 1200, spent: 980, clicks: 4850, conversions: 394 },
    { id: "cmp3", name: "Google Search Brand Terms", channel: "Search", status: "Paused", budget: 800, spent: 800, clicks: 2100, conversions: 155 },
  ]);

  // 7. Seed Notifications
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: "n1", type: "order", text: "New Order #1006 placed by Laila Mahmoud ($196.00)", date: "Just now", read: false },
    { id: "n2", type: "stock", text: "Radiance Glow Serum is running low (5 remaining)", date: "2 hours ago", read: false },
    { id: "n3", type: "review", text: "New pending review submitted by Yasmine Kamel", date: "5 hours ago", read: true },
  ]);

  // 8. Settings & Active Role
  const [settings, setSettings] = useState<StoreSettings>({
    storeName: "Jamaly Beauty Suite",
    currency: "USD",
    language: "en",
    shippingFlatRate: 15,
    taxRate: 14,
    twoFactorAuth: true,
  });

  const [activeRole, setActiveRole] = useState<AdminRole>("Super Admin");

  // Helper helper to trigger a notification
  const triggerMockNotification = (type: Notification["type"], text: string) => {
    const newNotification: Notification = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      text,
      date: "Just now",
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  // --- ACTIONS ---

  const addProduct = (p: Omit<AdminProduct, "id">) => {
    const newProduct: AdminProduct = {
      ...p,
      id: p.name_en.toLowerCase().replace(/\s+/g, "-") || Math.random().toString(36).substring(2, 9),
      sku: p.sku || `JAM-${p.category.toUpperCase().substring(0, 3)}-${Math.floor(1000 + Math.random() * 9000)}`,
    };
    setProducts((prev) => [newProduct, ...prev]);
    triggerMockNotification("stock", `Product "${newProduct.name_en}" added to catalog.`);
  };

  const updateProduct = (id: string, updatedFields: Partial<AdminProduct>) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const merged = { ...p, ...updatedFields };
          // If stock falls to 0, mark as draft/out of stock
          if (merged.stock === 0 && p.stock > 0) {
            triggerMockNotification("stock", `ALERT: "${merged.name_en}" is out of stock!`);
          } else if (merged.stock <= 5 && merged.stock > 0 && p.stock > 5) {
            triggerMockNotification("stock", `WARNING: "${merged.name_en}" is low on stock (${merged.stock} left).`);
          }
          return merged;
        }
        return p;
      })
    );
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (target) {
      triggerMockNotification("stock", `Product "${target.name_en}" removed from database.`);
    }
  };

  const duplicateProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    if (!target) return;
    const duplicated: AdminProduct = {
      ...target,
      id: `${target.id}-copy-${Math.floor(Math.random() * 100)}`,
      name_en: `${target.name_en} (Copy)`,
      name_ar: `${target.name_ar} (نسخة)`,
      sku: `${target.sku}-CPY`,
      stock: 10,
    };
    setProducts((prev) => [duplicated, ...prev]);
    triggerMockNotification("stock", `Duplicated product "${target.name_en}".`);
  };

  const updateOrderStatus = (id: string, status: Order["status"]) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === id) {
          // If completing order, decrease inventory stock
          if (status === "Completed" && order.status !== "Completed") {
            order.items.forEach((item) => {
              updateProduct(item.productId, {
                stock: Math.max(0, (products.find((p) => p.id === item.productId)?.stock || 1) - item.quantity),
              });
            });
          }
          return { ...order, status };
        }
        return order;
      })
    );
    triggerMockNotification("order", `Order #${id} status updated to ${status}.`);
  };

  const refundOrder = (id: string) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return;
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: "Refunded" as const } : o)));
    
    // Add refunded inventory back
    order.items.forEach((item) => {
      const currentProduct = products.find((p) => p.id === item.productId);
      if (currentProduct) {
        updateProduct(item.productId, { stock: currentProduct.stock + item.quantity });
      }
    });

    triggerMockNotification("refund", `Refund processed for Order #${id} ($${order.total.toFixed(2)}).`);
  };

  const cancelOrder = (id: string) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: "Cancelled" as const } : o)));
    triggerMockNotification("order", `Order #${id} has been cancelled.`);
  };

  const approveReview = (id: string) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status: "approved" as const } : r)));
    triggerMockNotification("review", "Review approved and published.");
  };

  const rejectReview = (id: string) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status: "rejected" as const } : r)));
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const addCoupon = (c: Omit<Coupon, "id" | "usages">) => {
    const newCoupon: Coupon = {
      ...c,
      id: Math.random().toString(36).substring(2, 9),
      usages: 0,
    };
    setCoupons((prev) => [newCoupon, ...prev]);
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  };

  const addCampaign = (c: Omit<Campaign, "id" | "spent" | "clicks" | "conversions">) => {
    const newC: Campaign = {
      ...c,
      id: Math.random().toString(36).substring(2, 9),
      spent: 0,
      clicks: 0,
      conversions: 0,
    };
    setCampaigns((prev) => [newC, ...prev]);
  };

  const updateSettings = (s: StoreSettings) => {
    setSettings(s);
    triggerMockNotification("stock", "Store settings updated successfully.");
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Simulate incoming business events (New reviews, new orders) every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand < 0.3) {
        // Mock new order
        const names = ["Amina Z.", "Lina K.", "Dina M.", "Ghada H.", "Maya S."];
        const randomName = names[Math.floor(Math.random() * names.length)];
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        const qty = Math.floor(Math.random() * 2) + 1;
        const price = randomProduct ? randomProduct.price * qty : 50;
        const orderId = (1000 + Math.floor(Math.random() * 9000)).toString();
        
        const newOrder: Order = {
          id: orderId,
          customerName: randomName,
          customerEmail: `${randomName.toLowerCase().replace(/\s/g, "")}@gmail.com`,
          total: price,
          date: new Date().toISOString().split("T")[0],
          status: "Pending",
          items: [{ productId: randomProduct?.id || "radiance-serum", quantity: qty, priceAtPurchase: randomProduct?.price || 50 }],
        };

        setOrders((prev) => [newOrder, ...prev]);
        triggerMockNotification("order", `New Order #${orderId} placed by ${randomName} ($${price.toFixed(2)})`);

        // Add customer spend
        setCustomers((prev) =>
          prev.map((c) =>
            c.name.startsWith(randomName.split(" ")[0])
              ? { ...c, totalSpend: c.totalSpend + price, ordersCount: c.ordersCount + 1, loyaltyPoints: c.loyaltyPoints + Math.floor(price) }
              : c
          )
        );
      } else if (rand < 0.6) {
        // Mock new review
        const reviewers = ["Rania F.", "Hoda B.", "Jana Y."];
        const reviewer = reviewers[Math.floor(Math.random() * reviewers.length)];
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        const comments = [
          "I really love this product, it smells amazing!",
          "Very premium touch and matches my skin tone perfectly.",
          "It is okay but could be cheaper.",
        ];
        const newReview: Review = {
          id: Math.random().toString(36).substring(2, 9),
          customerName: reviewer,
          productName: randomProduct?.name_en || "Jamaly Radiance Product",
          productId: randomProduct?.id || "radiance-serum",
          rating: Math.floor(Math.random() * 3) + 3, // 3 to 5 stars
          comment: comments[Math.floor(Math.random() * comments.length)],
          status: "pending",
          date: new Date().toISOString().split("T")[0],
        };
        setReviews((prev) => [newReview, ...prev]);
        triggerMockNotification("review", `New review submitted for ${newReview.productName}`);
      }
    }, 45000); // Trigger every 45s

    return () => clearInterval(interval);
  }, [products]);

  return (
    <AdminStoreContext.Provider
      value={{
        products,
        orders,
        reviews,
        customers,
        coupons,
        campaigns,
        notifications,
        settings,
        activeRole,
        setActiveRole,
        addProduct,
        updateProduct,
        deleteProduct,
        duplicateProduct,
        updateOrderStatus,
        refundOrder,
        cancelOrder,
        approveReview,
        rejectReview,
        deleteReview,
        addCoupon,
        deleteCoupon,
        addCampaign,
        updateSettings,
        markNotificationRead,
        markAllNotificationsRead,
        triggerMockNotification,
      }}
    >
      {children}
    </AdminStoreContext.Provider>
  );
};

export const useAdminStore = () => {
  const context = useContext(AdminStoreContext);
  if (!context) {
    throw new Error("useAdminStore must be used within an AdminStoreProvider");
  }
  return context;
};
