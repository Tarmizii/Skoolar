"use client";

import { SISWA_MENU_ITEMS } from "@/config/menus/menu-siswa";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { LogOut, Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function SiswaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('userRole'); 
    localStorage.removeItem('isLoggedIn');
    document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    router.push('/login');
    router.refresh(); 
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 md:max-w-md md:mx-auto md:border-x">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-4 py-3 bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>S</AvatarFallback>
            </Avatar>
            <div>
                <div className="text-sm font-semibold">Tarmizi Alfikri</div>
                <div className="text-xs text-muted-foreground">XI MIPA 1</div>
            </div>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </Button>
             <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="w-5 h-5 text-gray-600" />
            </Button>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20 p-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-20 md:max-w-md md:mx-auto">
        <div className="flex justify-around items-center h-16">
            {SISWA_MENU_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                    <Link 
                        key={item.key} 
                        href={item.href}
                        className={cn(
                            "flex flex-col items-center justify-center w-full h-full gap-1 text-xs font-medium transition-colors",
                            isActive 
                                ? "text-blue-600" 
                                : "text-gray-500 hover:text-gray-900"
                        )}
                    >
                        <Icon className={cn("w-5 h-5", isActive && "fill-current")} />
                        <span>{item.label}</span>
                    </Link>
                );
            })}
        </div>
      </nav>
    </div>
  );
}
