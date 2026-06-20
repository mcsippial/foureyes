import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { AppShell } from "@/components/AppShell";
import { AppStoreProvider, useStore } from "@/store/AppStore";
import { Onboarding } from "@/screens/Onboarding";
import { Home } from "@/screens/Home";
import { EyeCheck } from "@/screens/EyeCheck";
import { Scan } from "@/screens/Scan";
import { Trends } from "@/screens/Trends";
import { Relief } from "@/screens/Relief";
import { ReliefPlaybook } from "@/screens/ReliefPlaybook";
import { Soothing } from "@/screens/Soothing";
import { Profile } from "@/screens/Profile";

function RequireOnboarding({ children }: { children: React.ReactNode }) {
  const { state } = useStore();
  const location = useLocation();
  if (!state.onboarded) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }
  return <>{children}</>;
}

function Gate() {
  const { state } = useStore();
  return state.onboarded ? (
    <Navigate to="/home" replace />
  ) : (
    <Onboarding />
  );
}

export default function App() {
  return (
    <AppStoreProvider>
      <Routes>
        <Route path="/" element={<Gate />} />

        {/* Full-screen flows (no tab bar) */}
        <Route
          path="/check"
          element={
            <RequireOnboarding>
              <EyeCheck />
            </RequireOnboarding>
          }
        />
        <Route
          path="/relief/:id"
          element={
            <RequireOnboarding>
              <ReliefPlaybook />
            </RequireOnboarding>
          }
        />
        <Route
          path="/soothe/:mode"
          element={
            <RequireOnboarding>
              <Soothing />
            </RequireOnboarding>
          }
        />

        {/* Tabbed app */}
        <Route
          element={
            <RequireOnboarding>
              <AppShell />
            </RequireOnboarding>
          }
        >
          <Route path="/home" element={<Home />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/relief" element={<Relief />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppStoreProvider>
  );
}
