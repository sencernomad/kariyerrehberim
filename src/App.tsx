import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import Chat from "./pages/Chat";
import Resources from "./pages/Resources";
import QuizHome from "./pages/QuizHome";
import QuizModule from "./pages/QuizModule";
import DijitalKopru from "./pages/DijitalKopru";
import NotFound from "./pages/NotFound";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <SiteHeader />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/quiz" element={<QuizHome />} />
                <Route path="/quiz/:moduleId" element={<QuizModule />} />
                <Route path="/dijital-kopru/kaynaklar" element={<DijitalKopru />} />
                <Route path="/dijital-kopru/quiz" element={<DijitalKopru />} />
                <Route path="/dijital-kopru/quiz/:moduleId" element={<QuizModule />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <SiteFooter />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
