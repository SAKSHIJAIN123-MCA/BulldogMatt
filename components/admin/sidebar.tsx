"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  ChevronDown,
  ChevronRight,
  Plus,
  List,
  Tags,
  PlusIcon,
  MinusIcon,
  MenuIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface SidebarItem {
  title: string;
  icon: React.ReactNode;
  href?: string;
  children?: {
    title: string;
    href: string;
    icon?: React.ReactNode;
  }[];
}

const sidebarItems: SidebarItem[] = [
  {
    title: "Dashboard",
    icon: <LayoutDashboard className="w-5 h-5" />,
    href: "/admin/dashboard",
  },
  {
    title: "Blog",
    icon: <BookOpen className="w-5 h-5" />,
    children: [
      {
        title: "All Blog",
        href: "/admin/blog",
        icon: <List className="w-4 h-4" />,
      },
      {
        title: "Add Blog",
        href: "/admin/blog/add",
        icon: <Plus className="w-4 h-4" />,
      },
      
    ],
  },
  {
    title: "Offerings",
    icon: <GraduationCap className="w-5 h-5" />,
    children: [
      {
        title: "All Offerings",
        href: "/admin/offering",
        icon: <List className="w-4 h-4" />,
      },
      {
        title: "Add Offerings",
        href: "/admin/offering/add",
        icon: <Plus className="w-4 h-4" />,
      },
       
     
    ],
  },
  {
    title: "Users",
    icon: <LayoutDashboard className="w-5 h-5" />,
    href: "/admin/users",
  },
 
  {
    title: "Settings",
    icon: <GraduationCap className="w-5 h-5" />,
    children: [
      {
        title: "Contact Address",
        href: "/admin/contact-address",
        icon: <List className="w-4 h-4" />,
      },
     
      {
        title: "Privacy Policy",
        href: "/admin/privacypolicy",
        icon: <Tags className="w-4 h-4" />,
      },
      {
        title: "Terms & Conditions",
        href: "/admin/termsandconditions",
        icon: <Tags className="w-4 h-4" />,
      },
     
    ],
  },
   {
    title: "Contact Us",
    icon: <LayoutDashboard className="w-5 h-5" />,
    href: "/admin/contact-us",
  },
    {
    title: "FAQ",
    icon: <PlusIcon className="w-5 h-5" />,
    href: "/admin/faq",
  },
   {
    title: "Testimonials",
    icon: <MinusIcon className="w-5 h-5" />,
    href: "/admin/testimonials",
  },
  {
    title: "Stories",
    icon: <MenuIcon className="w-5 h-5" />,
    href: "/admin/offerings",
  },
];

export function AdminSidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>(["Courses"]);
  const pathname = usePathname();

  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  return (
    <div
      className="w-64 text-white min-h-screen bg-gradient-to-b"
      style={{ background: "linear-gradient(to bottom, #30556A, #5B1D21)" }}
    >
      <div className="bg-bluedarklogocolor w-full py-[20px]">
        <div className="flex items-center gap-2 justify-center">
          <Image
            src="/images/bull-logo.jpg"
            alt="BulldogMatt Logo"
            width={50}
            height={50}
            className="rounded-sm"
          />
          <span className="text-xl font-semibold">BullDogMatt</span>
        </div>
      </div>

      <div className="p-5">
        <nav className="space-y-2">
          {sidebarItems.map((item) => (
            <div key={item.title} className="">
              {item.href ? (
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-white ",
                    pathname === item.href
                      ? "bg-white/10" // selected item thoda highlight
                      : "hover:bg-white/10"
                  )}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => toggleExpanded(item.title)}
                    className="flex items-center justify-between w-full px-3 py-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.title}</span>
                    </div>
                    {expandedItems.includes(item.title) ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>

                  {expandedItems.includes(item.title) && item.children && (
                    <div className="ml-6 mt-2 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm text-white hover:bg-white/10",
                            pathname === child.href ? "bg-white/10" : ""
                          )}
                        >
                          {child.icon}
                          <span>{child.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
