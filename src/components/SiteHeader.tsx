import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { Bot, Menu, Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const SiteHeader = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-shadow duration-300 shadow-sm">
      <div className="container flex h-16 items-center">
        <Link to="/" className="flex items-center gap-2 mr-6">
          <div className="w-8 h-8 rounded-lg hero-gradient flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl">AI Kariyer Mentoru</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 flex-1">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === "/" ? "text-primary" : "text-muted-foreground"
              }`}
          >
            Ana Sayfa
          </Link>
          <Link
            to="/chat"
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === "/chat" ? "text-primary" : "text-muted-foreground"
              }`}
          >
            Sohbet
          </Link>
          <Link
            to="/dijital-kopru/kaynaklar"
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname.startsWith("/dijital-kopru") ? "text-primary" : "text-muted-foreground"
              }`}
          >
            Dijital Köprü
          </Link>
          <Link
            to="/resources"
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname === "/resources" ? "text-primary" : "text-muted-foreground"
              }`}
          >
            Kaynaklar
          </Link>
          <Link
            to="/quiz"
            className={`text-sm font-medium transition-colors hover:text-primary ${location.pathname.startsWith("/quiz") ? "text-primary" : "text-muted-foreground"
              }`}
          >
            Quiz
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          {location.pathname !== "/chat" && (
            <Button asChild variant="default" className="hidden sm:inline-flex">
              <Link to="/chat">Sohbet</Link>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="h-9 w-9 transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 transition-transform duration-300" />
            ) : (
              <Moon className="h-5 w-5 transition-transform duration-300" />
            )}
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;