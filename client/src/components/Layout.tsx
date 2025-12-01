import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu, BarChart2, Database, FileSpreadsheet, PieChart, Activity, Home, Settings, Layers, Sigma, BrainCircuit } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { name: "الرئيسية", path: "/", icon: Home },
    { name: "الوحدة 1: الأساسيات", path: "/unit1", icon: Activity },
    { name: "مقدمة في الإحصاء", path: "/statistics", icon: Sigma },
    { name: "اختبر معلوماتك", path: "/quizzes", icon: BrainCircuit },
    { name: "الوحدة 2: Excel", path: "/unit2", icon: FileSpreadsheet },
    { name: "الوحدة 3: SQL", path: "/unit3", icon: Database },
    { name: "الوحدة 4: Power BI", path: "/unit4", icon: BarChart2 },
    { name: "الوحدة 5: Tableau", path: "/unit5", icon: PieChart },
    { name: "دليل المشروع", path: "/guide", icon: Settings },
    { name: "مشاريع كاملة", path: "/projects", icon: BarChart2 },
    { name: "شروحات خاصة", path: "/special-tutorials", icon: Layers },
    { name: "مواد بجروت", path: "/bagrut", icon: FileSpreadsheet },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground" dir="rtl">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-secondary/20 blur-[100px] animate-pulse delay-1000" />
        <div className="absolute -bottom-[10%] left-[20%] w-[30%] h-[30%] rounded-full bg-accent/20 blur-[80px] animate-pulse delay-2000" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/30">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden hover:bg-primary/10 hover:text-primary">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">القائمة</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[350px] border-l border-border/40 bg-background/80 backdrop-blur-xl">
                <SheetTitle className="sr-only">قائمة التنقل</SheetTitle>
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link key={item.path} href={item.path}>
                      <Button
                        variant={location === item.path ? "secondary" : "ghost"}
                        className={cn(
                          "w-full justify-start gap-3 text-lg font-medium transition-all duration-300",
                          location === item.path 
                            ? "bg-primary/20 text-primary shadow-[0_0_15px_rgba(var(--primary),0.3)]" 
                            : "hover:bg-primary/10 hover:text-primary hover:translate-x-1"
                        )}
                      >
                        <item.icon className="h-5 w-5" />
                        {item.name}
                      </Button>
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 border border-primary/30 shadow-[0_0_10px_rgba(var(--primary),0.3)] transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(var(--primary),0.5)] group-hover:scale-110">
                  <BarChart2 className="h-5 w-5 text-primary" />
                </div>
                <span className="hidden font-bold sm:inline-block text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-secondary">
                  تحليل البيانات
                </span>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <Button
                  variant={location === item.path ? "secondary" : "ghost"}
                  size="sm"
                  className={cn(
                    "gap-2 transition-all duration-300 rounded-full px-4",
                    location === item.path 
                      ? "bg-primary/20 text-primary shadow-[0_0_15px_rgba(var(--primary),0.3)] border border-primary/20" 
                      : "hover:bg-primary/10 hover:text-primary hover:scale-105"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Button>
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="container py-8 md:py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/40 backdrop-blur-lg py-8 mt-auto">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-right">
            حقوق النشر محفوظة لأحمد الطلالقة Ahmd Atlalka © 2025
          </p>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full">
              عن المشروع
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full">
              اتصل بنا
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
