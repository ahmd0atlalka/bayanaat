import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Unit1 from "./pages/Unit1";
import Unit2 from "./pages/Unit2";
import Unit3 from "./pages/Unit3";
import Unit4 from "./pages/Unit4";
import Unit5 from "./pages/Unit5";
import Projects from "./pages/Projects";
import ProjectGuide from "./pages/ProjectGuide";
import StatisticsIntro from "./pages/StatisticsIntro";
import Quizzes from "./pages/Quizzes";
import ComingSoon from "./pages/ComingSoon";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/unit1" component={Unit1} />
      <Route path="/unit2" component={Unit2} />
      <Route path="/unit3" component={Unit3} />
      <Route path="/unit4" component={Unit4} />
      <Route path="/unit5" component={Unit5} />
      <Route path="/projects" component={Projects} />
      <Route path="/guide" component={ProjectGuide} />
      <Route path="/statistics" component={StatisticsIntro} />
      <Route path="/quizzes" component={Quizzes} />
      <Route path="/special-tutorials">
        <ComingSoon 
          title="شروحات خاصة" 
          desc="نعمل حالياً على إعداد مجموعة من الشروحات المتقدمة والمخصصة لمواضيع محددة في علم البيانات. انتظرونا قريباً!" 
        />
      </Route>
      <Route path="/bagrut">
        <ComingSoon 
          title="مواد بجروت" 
          desc="سيتم توفير نماذج امتحانات سابقة، حلول نموذجية، وملخصات شاملة لمادة البجروت في علم البيانات قريباً." 
        />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
