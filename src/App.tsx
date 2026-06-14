import { Router, Route } from './hooks/useRouter';
import Layout from './components/layout/Layout';
import DashboardPage from './components/dashboard/DashboardPage';
import SubmissionPage from './components/submission/SubmissionPage';
import LoadGenPage from './components/loadgen/LoadGenPage';
import TelemetryPage from './components/telemetry/TelemetryPage';
import LeaderboardPage from './components/leaderboard/LeaderboardPage';
import AIAdvisorPage from './components/ai/AIAdvisorPage';
import ArchitecturePage from './components/architecture/ArchitecturePage';
import AdminPage from './components/admin/AdminPage';

export default function App() {
  return (
    <Router>
      <Layout>
        <Route path="/" end>
          <DashboardPage />
        </Route>
        <Route path="/submission">
          <SubmissionPage />
        </Route>
        <Route path="/loadgen">
          <LoadGenPage />
        </Route>
        <Route path="/telemetry">
          <TelemetryPage />
        </Route>
        <Route path="/leaderboard">
          <LeaderboardPage />
        </Route>
        <Route path="/ai-advisor">
          <AIAdvisorPage />
        </Route>
        <Route path="/architecture">
          <ArchitecturePage />
        </Route>
        <Route path="/admin">
          <AdminPage />
        </Route>
      </Layout>
    </Router>
  );
}
