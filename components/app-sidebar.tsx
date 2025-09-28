"use client";

import type * as React from "react";
import {
  Settings2,
  SquareTerminal,
  Users,
  Package,
  Calendar,
  DollarSign,
  BarChart3,
  Shield,
  Building2,
  Waves,
  Box,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

// { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
// { name: "Bookings", href: "/bookings", icon: Calendar },
// { name: "Products", href: "/products", icon: Package },
// { name: "Packages", href: "/packages", icon: Box },
// { name: "Vendors", href: "/vendors", icon: Users },
// { name: "Customers", href: "/customers", icon: UserCircle },
// { name: "Users", href: "/users", icon: UserCheck },

// This is sample data.
const data = {
  user: {
    name: "Admin User",
    email: "admin@admin panel.com",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  teams: [
    {
      name: "Admin Panel Resort",
      logo: Waves,
      plan: "Operations System",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon: SquareTerminal,
    },
    {
      title: "Bookings",
      url: "/bookings",
      icon: Calendar,
    },
    {
      title: "Products",
      url: "/products",
      icon: Package,
    },
    {
      title: "Packages",
      url: "/packages",
      icon: Box,
    },
    {
      title: "Vendors",
      url: "/vendors",
      icon: Users,
    },
    {
      title: "Customers",
      url: "/customers",
      icon: Users,
    },

    {
      title: "Reports",
      url: "/reports",
      icon: BarChart3,
      items: [
        {
          title: "Sales Reports",
          url: "/reports/sales",
        },
        {
          title: "Vendor Performance",
          url: "/reports/vendors",
        },
        {
          title: "Partner Commission",
          url: "/reports/commission",
        },
        {
          title: "Occupancy Trends",
          url: "/reports/occupancy",
        },
      ],
    },
  ],
  projects: [
    {
      name: "System Settings",
      url: "/settings",
      icon: Settings2,
    },
    {
      name: "User Management",
      url: "/users",
      icon: Shield,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
