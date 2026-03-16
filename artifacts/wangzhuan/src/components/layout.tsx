import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useGetCurrentUser, useLogout } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";
import {
  Menu,
  X,
  Sparkles,
  Diamond,
  BookOpen,
  Crown,
  TerminalSquare,
  User,
  LogOut,
  Link as LinkIcon,
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { data: user } = useGetCurrentUser({
    query: { retry: false, refetchOnWindowFocus: false },
  });

  const logoutMutation = useLogout();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "首页", href: "/", icon: Sparkles },
    { name: "免费项目", href: "/projects/free", icon: TerminalSquare },
    { name: "付费项目", href: "/projects/paid", icon: Diamond },
    { name: "网赚文章", href: "/articles", icon: BookOpen },
    { name: "网赚教程", href: "/tutorials", icon: BookOpen },
    { name: "VIP会员", href: "/membership", icon: Crown },
  ];

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      {/* Background ambient lighting */}
      <div className="fixed top-[-50%] left-[-10%] w-[70%] h-[70%] rounded-full bg-primary/10 blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-50%] right-[-10%] w-[70%] h-[70%] rounded-full bg-secondary/10 blur-[120px] pointer-events-none z-0" />

      {/* Navigation */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-secondary shadow-lg shadow-primary/20 group-hover:shadow-primary/40 transition-all duration-300">
                <img
                  src={`${import.meta.env.BASE_URL}images/logo-icon.png`}
                  alt="Logo"
                  className="w-6 h-6 object-contain"
                />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all">
                赚钱宝典
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1 md:gap-2">
              {navLinks.map((link) => {
                const isActive = location === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2",
                      isActive
                        ? "bg-white/10 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                        : "text-muted-foreground hover:text-white hover:bg-white/5",
                    )}
                  >
                    <link.icon className="w-4 h-4" />
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Auth */}
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <Link
                    href="/profile"
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-white transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary p-[2px]">
                      <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    {user.username}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10"
                    title="退出登录"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-sm font-medium text-muted-foreground hover:text-white transition-colors px-4 py-2"
                  >
                    登录
                  </Link>
                  <Link
                    href="/register"
                    className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-white text-black hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                  >
                    免费注册
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-muted-foreground hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden fixed inset-0 z-40 pt-20 bg-background/95 backdrop-blur-xl"
          >
            <div className="p-4 space-y-4 flex flex-col h-full">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "p-4 rounded-xl text-lg font-medium flex items-center gap-3",
                      location === link.href
                        ? "bg-primary/20 text-primary"
                        : "text-muted-foreground",
                    )}
                  >
                    <link.icon className="w-5 h-5" />
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto pb-8 space-y-4">
                {user ? (
                  <>
                    <Link
                      href="/profile"
                      className="w-full flex items-center justify-center gap-2 p-4 rounded-xl bg-white/5 text-white font-medium"
                    >
                      <User className="w-5 h-5" /> 个人中心
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full p-4 rounded-xl bg-destructive/20 text-destructive font-medium"
                    >
                      退出登录
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="w-full block text-center p-4 rounded-xl bg-white/5 text-white font-medium"
                    >
                      登录
                    </Link>
                    <Link
                      href="/register"
                      className="w-full block text-center p-4 rounded-xl bg-primary text-primary-foreground font-medium shadow-lg shadow-primary/25"
                    >
                      免费注册
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 relative z-10 pt-20">{children}</main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/40 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-4">
                <img
                  src={`${import.meta.env.BASE_URL}images/logo-icon.png`}
                  alt="Logo"
                  className="w-6 h-6 object-contain grayscale opacity-70"
                />
                <span className="font-display font-bold text-xl text-white/90">
                  赚钱宝典
                </span>
              </Link>
              <p className="text-muted-foreground text-sm max-w-sm">
                全网最优质的网赚项目分享平台，汇聚海量免费与付费实操教程，助力您的副业变现之路。
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">快捷导航</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    href="/projects/free"
                    className="hover:text-primary transition-colors"
                  >
                    免费项目
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects/paid"
                    className="hover:text-primary transition-colors"
                  >
                    付费项目
                  </Link>
                </li>
                <li>
                  <Link
                    href="/membership"
                    className="hover:text-primary transition-colors"
                  >
                    购买会员
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">关于我们</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-primary transition-colors"
                  >
                    联系方式
                  </Link>
                </li>
                <li>
                  <Link
                    href="/friend-links"
                    className="hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <LinkIcon className="w-3 h-3" />
                    友情链接
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} 赚钱宝典. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
