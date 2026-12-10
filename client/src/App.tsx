import { Switch, Route, Redirect } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/lib/language-context";
import Home from "@/pages/Home";
import Members from "@/pages/Members";
import Publications from "@/pages/Publications";
import Admin from "@/pages/Admin";
import Sessions from "@/pages/Sessions";
import ProgramPage from "@/pages/ProgramPage";

function AnimatedRoutes() {
  const shouldReduceMotion = useReducedMotion();

  const pageTransition = shouldReduceMotion
    ? { duration: 0.01 }
    : { type: "spring" as const, stiffness: 80, damping: 20, mass: 0.9 };

  return (
    <>
      <Switch>
        <Route path="/">
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={pageTransition}
          >
            <Home />
          </motion.div>
        </Route>
        <Route path="/members">
          <motion.div
            key="members"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={pageTransition}
          >
            <Members />
          </motion.div>
        </Route>
        <Route path="/publications">
          <motion.div
            key="publications"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={pageTransition}
          >
            <Publications />
          </motion.div>
        </Route>
        <Route path="/sessions">
          <motion.div
            key="sessions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={pageTransition}
          >
            <Sessions />
          </motion.div>
        </Route>
        <Route path="/admin" component={Admin} />
        <Route path="/programs/:id">
          {(params) => (
            <motion.div
              key={`program-${params.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={pageTransition}
            >
              <ProgramPage />
            </motion.div>
          )}
        </Route>
        <Route path="/:rest*">
          <Redirect to="/" />
        </Route>
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <Toaster />
          <AnimatedRoutes />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
