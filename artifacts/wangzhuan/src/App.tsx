import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Home } from "./pages/home";
import { Projects } from "./pages/projects";
import { ProjectDetail } from "./pages/project-detail";
import { Articles } from "./pages/articles";
import { ArticleDetail } from "./pages/article-detail";
import { Tutorials } from "./pages/tutorials";
import { TutorialDetail } from "./pages/tutorial-detail";
import { Membership } from "./pages/membership";
import { Profile } from "./pages/profile";
import { Login } from "./pages/auth/login";
import { Register } from "./pages/auth/register";
import { Contact } from "./pages/contact";
import { FriendLinks } from "./pages/friend-links";
import { ShareLink } from "./pages/share-link";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/projects/free" component={Projects} />
      <Route path="/projects/paid" component={Projects} />
      <Route path="/projects/all" component={Projects} />
      <Route path="/projects/:id" component={ProjectDetail} />
      <Route path="/projects/:id/share" component={ShareLink} />
      
      <Route path="/articles" component={Articles} />
      <Route path="/articles/:id" component={ArticleDetail} />
      
      <Route path="/tutorials" component={Tutorials} />
      <Route path="/tutorials/:id" component={TutorialDetail} />
      
      <Route path="/membership" component={Membership} />
      <Route path="/profile" component={Profile} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/contact" component={Contact} />
      <Route path="/friend-links" component={FriendLinks} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
