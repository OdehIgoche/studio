"use client";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { DashboardNav } from "@/components/dashboard-nav";
import {
  LayoutDashboard,
  Users,
  Book,
  FilePenLine,
  FileText,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Icons } from "@/components/icons";
import { usePathname } from 'next/navigation';

const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Students", href: "/dashboard/students", icon: Users },
  { title: "Subjects", href: "/dashboard/subjects", icon: Book },
  { title: "Scores", href: "/dashboard/scores", icon: FilePenLine },
  { title: "Results", href: "/dashboard/results", icon: FileText },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const getPageTitle = () => {
    const item = navItems.find(item => item.href === pathname);
    return item ? item.title : 'Dashboard';
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Icons.logo className="size-7 text-primary" />
            <span className="text-lg font-semibold font-headline">Angus Fraser International College</span>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <DashboardNav items={navItems} />
        </SidebarContent>

        <SidebarFooter>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/teacher/40/40" />
              <AvatarFallback>T</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium truncate">Teacher Name</p>
                <p className="text-xs text-muted-foreground truncate">teacher@school.com</p>
            </div>
            <Link href="/" passHref>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                </Button>
            </Link>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="md:hidden"/>
            <h1 className="text-2xl font-bold font-headline">{getPageTitle()}</h1>
          </div>
          <p className="text-sm text-muted-foreground hidden md:block">Welcome back, Teacher!</p>
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
