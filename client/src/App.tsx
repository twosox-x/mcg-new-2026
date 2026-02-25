import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop"; // Helper component needed

import Home from "@/pages/Home";

import { Suspense, lazy, useEffect } from "react";
import { useLocation } from "wouter";

const Programs = lazy(() => import("@/pages/Programs"));
const ProgramDetails = lazy(() => import("@/pages/ProgramDetails"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const Graduation = lazy(() => import("@/pages/Graduation"));
const NotFound = lazy(() => import("@/pages/not-found"));

function ScrollHandler() {
  const [pathname] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      <ScrollHandler />
      <Navbar />
      <main className="flex-grow">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center">
              <div className="w-10 h-10 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
            </div>
          }
        >
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/programs" component={Programs} />
            <Route path="/programs/:id" component={ProgramDetails} />
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route path="/graduation" component={Graduation} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
