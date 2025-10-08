import { 
  LayoutDashboard, 
  Home, 
  AlertCircle, 
  DollarSign, 
  Bell,
  Users,
  LogOut,
  Building2
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

export function AppSidebar() {
  const { role, signOut } = useAuth();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  const getNavItems = () => {
    const commonItems = [
      { title: "Dashboard", url: `/dashboard/${role}`, icon: LayoutDashboard },
      { title: "Announcements", url: "/announcements", icon: Bell },
    ];

    if (role === "admin") {
      return [
        ...commonItems,
        { title: "Rooms", url: "/rooms", icon: Home },
        { title: "Complaints", url: "/complaints", icon: AlertCircle },
        { title: "Fees", url: "/fees", icon: DollarSign },
        { title: "Users", url: "/users", icon: Users },
      ];
    } else if (role === "staff") {
      return [
        ...commonItems,
        { title: "Rooms", url: "/rooms", icon: Home },
        { title: "Complaints", url: "/complaints", icon: AlertCircle },
      ];
    } else {
      return [
        ...commonItems,
        { title: "My Room", url: "/my-room", icon: Home },
        { title: "My Complaints", url: "/my-complaints", icon: AlertCircle },
        { title: "My Fees", url: "/my-fees", icon: DollarSign },
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b p-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center flex-shrink-0">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          {!isCollapsed && (
            <div>
              <h2 className="font-bold text-sm">HostelHub</h2>
              <p className="text-xs text-muted-foreground capitalize">{role}</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url}
                      className={({ isActive }) =>
                        isActive ? "bg-muted text-primary font-medium" : ""
                      }
                    >
                      <item.icon className="h-4 w-4" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-2">
        <Button
          variant="ghost"
          onClick={signOut}
          className="w-full justify-start"
          size={isCollapsed ? "icon" : "default"}
        >
          <LogOut className="h-4 w-4" />
          {!isCollapsed && <span className="ml-2">Logout</span>}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
