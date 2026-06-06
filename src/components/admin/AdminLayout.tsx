import React, { useState, useEffect } from "react";
import { useAdminStore, AdminRole } from "./AdminStore";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { Globe, 
  LayoutDashboard, 
  ShoppingBag, 
  Tag, 
  Layers, 
  Users, 
  MessageSquare, 
  Boxes, 
  Ticket, 
  Megaphone, 
  BarChart3, 
  FileEdit, 
  Settings, 
  Bell, 
  Sun, 
  Moon, 
  User, 
  Shield, 
  ChevronDown, 
  LogOut, 
  Menu, 
  X,
  Sparkles,
  Search,
  CheckCheck
} from "lucide-react";
import { toast } from "sonner";

// Import Views
import { DashboardView } from "./views/DashboardView";
import { OrdersView } from "./views/OrdersView";
import { ProductsView } from "./views/ProductsView";
import { CategoriesView } from "./views/CategoriesView";
import { CustomersView } from "./views/CustomersView";
import { ReviewsView } from "./views/ReviewsView";
import { InventoryView } from "./views/InventoryView";
import { CouponsView } from "./views/CouponsView";
import { MarketingView } from "./views/MarketingView";
import { ReportsView } from "./views/ReportsView";
import { ContentView } from "./views/ContentView";
import { SettingsView } from "./views/SettingsView";

interface AdminLayoutProps {
  activeTab: string;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ activeTab }) => {
  const { 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead, 
    activeRole, 
    setActiveRole 
  } = useAdminStore();

  const { lang, setLang } = useI18n();

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Initialize Theme from localStorage or media query
  useEffect(() => {
    const savedTheme = localStorage.getItem("admin-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("admin-theme", "dark");
      toast.success("Dark Mode activated.");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("admin-theme", "light");
      toast.success("Light Mode activated.");
    }
  };

  const handleRoleChange = (role: AdminRole) => {
    setActiveRole(role);
    setIsRoleMenuOpen(false);
    toast.success(`Role switched to ${role}. Permissions updated.`);
  };

  const unreadNotifications = notifications.filter(n => !n.read);
  const unreadCount = unreadNotifications.length;

  const sidebarLinks = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "products", label: "Products", icon: Tag },
    { id: "categories", label: "Categories", icon: Layers },
    { id: "customers", label: "Customers", icon: Users },
    { id: "reviews", label: "Reviews", icon: MessageSquare },
    { id: "inventory", label: "Inventory", icon: Boxes },
    { id: "coupons", label: "Coupons", icon: Ticket },
    { id: "marketing", label: "Marketing", icon: Megaphone },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "content", label: "Content", icon: FileEdit },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const renderActiveView = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardView onNavigateTab={(tab) => {
          // Direct navigation trigger using standard DOM click or routing
          const link = document.getElementById(`sidebar-link-${tab}`);
          if (link) link.click();
        }} />;
      case "orders":
        return <OrdersView />;
      case "products":
        return <ProductsView />;
      case "categories":
        return <CategoriesView />;
      case "customers":
        return <CustomersView />;
      case "reviews":
        return <ReviewsView />;
      case "inventory":
        return <InventoryView />;
      case "coupons":
        return <CouponsView />;
      case "marketing":
        return <MarketingView />;
      case "reports":
        return <ReportsView />;
      case "content":
        return <ContentView />;
      case "settings":
        return <SettingsView />;
      default:
        return <DashboardView onNavigateTab={() => {}} />;
    }
  };

  const currentTabLabel = sidebarLinks.find(link => link.id === activeTab)?.label || "Dashboard";

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#1a1a1a] flex font-sans transition-colors duration-300">
      
      {/* 1. SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 glass dark:glass-dark border-r border-border transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-0"
      } ${!isSidebarOpen && "hidden md:block"}`}>
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-xl font-bold tracking-widest text-ink dark:text-cream">JAMALY</span>
            <span className="bg-gold/20 text-gold text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded">Admin</span>
          </Link>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden p-1.5 hover:bg-black/5 dark:hover:bg-white/5 text-muted-foreground rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="p-4 space-y-1 h-[calc(100vh-4rem)] overflow-y-auto">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <Link
                key={link.id}
                id={`sidebar-link-${link.id}`}
                to="/admin"
                search={{ tab: link.id }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive 
                    ? "bg-rose-gold text-white shadow-soft" 
                    : "text-muted-foreground hover:bg-black/5 dark:hover:bg-white/5 hover:text-ink dark:hover:text-cream"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-muted-foreground"}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* 2. MAIN WORKSPACE CONTAINER */}
      <div className="flex-1 flex flex-col min-h-screen relative overflow-hidden">
        
        {/* TOPBAR HEADER */}
        <header className="h-16 border-b border-border glass dark:glass-dark flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1.5 hover:bg-black/5 dark:hover:bg-white/5 text-muted-foreground rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="font-display text-lg font-bold tracking-tight text-ink dark:text-cream md:text-xl">
              {currentTabLabel}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            
            {/* ROLE SWITCHER */}
            <div className="relative">
              <button 
                onClick={() => { setIsRoleMenuOpen(!isRoleMenuOpen); setIsNotificationsOpen(false); setIsUserMenuOpen(false); }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border hover:bg-black/5 dark:hover:bg-white/5 text-xs font-semibold text-ink dark:text-cream transition shadow-soft"
              >
                <Shield className="w-3.5 h-3.5 text-rose-gold" />
                <span>{activeRole}</span>
                <ChevronDown className="w-3 h-3 text-muted-foreground" />
              </button>

              {isRoleMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 glass dark:glass-dark bg-background rounded-2xl shadow-luxury border border-border py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider px-4 py-1 block">Switch Security Role</span>
                  {(["Super Admin", "Manager", "Customer Support"] as AdminRole[]).map((role) => (
                    <button
                      key={role}
                      onClick={() => handleRoleChange(role)}
                      className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition flex items-center justify-between ${
                        activeRole === role ? "text-rose-gold" : "text-muted-foreground"
                      }`}
                    >
                      <span>{role}</span>
                      {activeRole === role && <span className="w-1.5 h-1.5 bg-rose-gold rounded-full" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* LANGUAGE SELECTOR */}
            <button 
              onClick={() => {
                const nextLang = lang === "en" ? "ar" : "en";
                setLang(nextLang);
                toast.success(nextLang === "ar" ? "تم تغيير لغة الإدارة للعربية" : "Admin dashboard language set to English");
              }}
              className="p-2 hover:bg-black/5 dark:hover:bg-white/5 text-muted-foreground hover:text-ink dark:hover:text-cream rounded-xl transition flex items-center gap-1 text-xs font-semibold"
              title={lang === "en" ? "تحويل للعربية" : "Switch to English"}
            >
              <Globe className="w-4 h-4" />
              <span className="font-mono uppercase">{lang === "en" ? "AR" : "EN"}</span>
            </button>

            {/* LIGHT/DARK MODE TOGGLE */}
            <button 
              onClick={toggleTheme}
              className="p-2 hover:bg-black/5 dark:hover:bg-white/5 text-muted-foreground hover:text-ink dark:hover:text-cream rounded-xl transition"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* REAL-TIME NOTIFICATION POPULAR CONTAINER */}
            <div className="relative">
              <button 
                onClick={() => { setIsNotificationsOpen(!isNotificationsOpen); setIsRoleMenuOpen(false); setIsUserMenuOpen(false); }}
                className="p-2 hover:bg-black/5 dark:hover:bg-white/5 text-muted-foreground hover:text-ink dark:hover:text-cream rounded-xl transition relative"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping-slow" />
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 glass dark:glass-dark bg-background rounded-2xl shadow-luxury border border-border overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200 flex flex-col max-h-96">
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <h4 className="font-bold text-sm text-ink dark:text-cream flex items-center gap-1.5">
                      <Bell className="w-4 h-4 text-rose-gold" />
                      <span>Notifications ({unreadCount} new)</span>
                    </h4>
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllNotificationsRead}
                        className="text-[10px] text-rose-gold hover:text-rose-gold/80 font-bold uppercase tracking-wider flex items-center gap-1"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>Mark all read</span>
                      </button>
                    )}
                  </div>

                  <div className="divide-y divide-border/50 overflow-y-auto flex-1 max-h-64">
                    {notifications.length > 0 ? (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          onClick={() => markNotificationRead(n.id)}
                          className={`p-4 text-xs transition cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 ${
                            !n.read ? "bg-rose-gold/5 border-l-2 border-l-rose-gold" : ""
                          }`}
                        >
                          <p className="font-medium text-ink dark:text-gray-200">{n.text}</p>
                          <span className="text-[10px] text-muted-foreground block mt-1">{n.date}</span>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center text-xs text-muted-foreground">All caught up! No recent alerts.</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* USER SETTINGS MENU */}
            <div className="relative">
              <button 
                onClick={() => { setIsUserMenuOpen(!isUserMenuOpen); setIsNotificationsOpen(false); setIsRoleMenuOpen(false); }}
                className="w-8 h-8 rounded-full bg-rose-gold/20 text-rose-gold border border-border flex items-center justify-center font-semibold text-xs transition-transform hover:scale-105"
              >
                {activeRole === "Super Admin" ? "SA" : activeRole === "Manager" ? "MN" : "CS"}
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 glass dark:glass-dark bg-background rounded-2xl shadow-luxury border border-border py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-2 border-b border-border/50 text-xs">
                    <span className="font-bold text-ink dark:text-white block">Atelier Account</span>
                    <span className="text-muted-foreground text-[10px]">admin@jamaly.com</span>
                  </div>
                  <Link
                    to="/"
                    className="w-full px-4 py-2.5 text-xs text-red-500 hover:bg-red-500/10 transition flex items-center gap-2 font-semibold"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Return to Atelier</span>
                  </Link>
                </div>
              )}
            </div>
            
          </div>
        </header>

        {/* MAIN BODY SCROLL AREA */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto select-none print:p-0 print:overflow-visible">
          {renderActiveView()}
        </main>
      </div>

    </div>
  );
};
