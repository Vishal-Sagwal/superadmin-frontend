import * as React from "react";
import {
  AudioWaveform,
  BookLock,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  ChartBarIncreasing,
} from "lucide-react";

import { NavMain } from "@/components/sidebar/nav-main";
// import { NavProjects } from "@/components/sidebar/nav-projects";
import { NavUser } from "@/components/sidebar/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarRail,
  // useSidebar,
} from "@/components/ui/sidebar";
// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },

  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Masters",
      url: "#",
      icon: ChartBarIncreasing,
      isActive: true,
      items: [
        {
          title: "Designation",
          url: "/admin/designation",
        },
        {
          title: "User",
          url: "/admin/user",
        },
        {
          title: "Program",
          url: "/admin/module",
        },
        {
          title: "Feature",
          url: "/admin/feature",
        },
        {
          title: "Plan",
          url: "/admin/plan",
        },
        {
          title: "Coupon",
          url: "/admin/coupon",
        },
        {
          title: "Email Template",
          url: "/admin/template",
        },
        {
          title: "Industry",
          url: "/admin/industry",
        },
        {
          title: "Job Profile",
          url: "/admin/job-profile",
        },
        {
          title: "Term & Policy",
          url: "/admin/term-policy",
        },
      ],
    },
    {
      title: "Reports",
      url: "#",
      icon: BookLock,
      items: [
        { title: "Login", url: "/admin/report/login" },
        {
          title: "History",
          url: "/admin/report/history",
        },
        {
          title: "Audit",
          url: "/admin/report/audit",
        },
      ],
    },
    // {
    //   title: "Documentation",
    //   url: "#",
    //   icon: BookOpen,
    //   items: [
    //     {
    //       title: "Introduction",
    //       url: "#",
    //     },
    //     {
    //       title: "Get Started",
    //       url: "#",
    //     },
    //     {
    //       title: "Tutorials",
    //       url: "#",
    //     },
    //     {
    //       title: "Changelog",
    //       url: "#",
    //     },
    //   ],
    // },
    // {
    //   title: "Settings",
    //   url: "#",
    //   icon: Settings2,
    //   items: [
    //     {
    //       title: "General",
    //       url: "#",
    //     },
    //     {
    //       title: "Team",
    //       url: "#",
    //     },
    //     {
    //       title: "Billing",
    //       url: "#",
    //     },
    //     {
    //       title: "Limits",
    //       url: "#",
    //     },
    //   ],
    // },
  ],
  projects: [
    {
      name: "Design Engineering",
      url: "#",
      icon: Frame,
    },
    {
      name: "Sales & Marketing",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Travel",
      url: "#",
      icon: Map,
    },
  ],
};

import { useLocation } from "react-router-dom";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { pathname } = useLocation();

  const navWithActive = data.navMain.map((section) => ({
    ...section,
    isActive: section.items?.some(
      (item) => pathname === item.url || pathname.startsWith(item.url)
    ),
    items: section.items?.map((item) => ({
      ...item,
      isActive: pathname === item.url || pathname.startsWith(item.url),
    })),
  }));

  return (
    <Sidebar className="top-16" collapsible="icon" {...props}>
      <SidebarContent>
        <NavMain items={navWithActive} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
