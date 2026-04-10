"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import type { NavItem } from "@/lib/types";

export function DashboardNav({ items }: { items: NavItem[] }) {
  const path = usePathname();

  if (!items?.length) {
    return null;
  }

  return (
    <SidebarMenu>
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <SidebarMenuItem key={index}>
            <Link href={item.disabled ? "#" : item.href}>
              <SidebarMenuButton
                isActive={path === item.href}
                tooltip={{children: item.title, side: "right"}}
              >
                <Icon />
                <span>{item.title}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
