import { ReactNode, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Calendar,
  FileText,
  CreditCard,
  LogOut,
  Bell,
  Search,
  Menu,
} from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setSidebarOpen(false);
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setSidebarOpen(false);
  };

  const adminNavItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
    { icon: Users, label: "Students", path: "/admin/students" },
    { icon: GraduationCap, label: "Batches", path: "/admin/batches" },
    { icon: Users, label: "Teachers", path: "/admin/teachers" },
    { icon: CreditCard, label: "Fees", path: "/admin/fees" },
  ];

  const teacherNavItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/teacher" },
    { icon: Calendar, label: "Attendance", path: "/teacher/attendance" },
    { icon: FileText, label: "Tests", path: "/teacher/tests" },
  ];

  const parentNavItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/parent" },
    { icon: Calendar, label: "Attendance", path: "/parent/attendance" },
    { icon: FileText, label: "Results", path: "/parent/results" },
    { icon: CreditCard, label: "Fees", path: "/parent/fees" },
  ];

  const navItems =
    user?.role === "admin"
      ? adminNavItems
      : user?.role === "teacher"
      ? teacherNavItems
      : parentNavItems;

  const SidebarContent = () => (
    <>
      <div className="h-16 flex items-center px-6 border-b border-[#E6EAF2]">
        <div className="w-8 h-8 rounded-lg bg-[#3B5BDB] flex items-center justify-center">
          <GraduationCap className="h-4 w-4 text-white" />
        </div>
        <span className="ml-3 text-lg font-semibold text-[#1F2937]">
          EduTrack
        </span>
      </div>

      <nav className="mt-4 space-y-1 flex-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              className={`relative w-full flex items-center gap-3 px-6 py-3 text-sm transition
                ${
                  isActive
                    ? "text-[#3B5BDB] font-medium"
                    : "text-[#475569] hover:bg-[#EEF2FF]"
                }`}
            >
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-[#3B5BDB] rounded-r" />
              )}
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#E6EAF2]">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-6 py-3 text-sm text-[#475569] hover:bg-red-50 hover:text-red-600 transition rounded-md"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      
      {/* MOBILE SIDEBAR */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent
          side="left"
          className="w-64 p-0 bg-[#F5F7FB] border-r border-[#E6EAF2] lg:hidden"
        >
          <div className="flex flex-col h-full">
            <SidebarContent />
          </div>
        </SheetContent>
      </Sheet>

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex lg:fixed inset-y-0 left-0 w-64 bg-[#F5F7FB] border-r border-[#E6EAF2] z-40 flex-col">
        <SidebarContent />
      </aside>

      {/* MAIN AREA */}
      <div className="lg:ml-64">
        <header className="h-16 bg-white border-b border-[#E6EAF2] flex items-center justify-between px-4 sm:px-6 gap-4">
          
          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md hover:bg-[#EEF2FF] transition"
            >
              <Menu className="h-5 w-5 text-[#475569]" />
            </button>
          </div>

          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 text-sm rounded-md border border-[#E6EAF2] bg-[#F8FAFC] focus:outline-none focus:ring-1 focus:ring-[#3B5BDB]"
            />
          </div>

          <div className="flex items-center gap-4">
            <Bell className="h-5 w-5 text-gray-500 hidden sm:block" />
            <div className="w-8 h-8 rounded-full bg-[#3B5BDB] text-white flex items-center justify-center font-semibold text-sm">
              {user?.name?.charAt(0)}
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;