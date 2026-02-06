import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import ReportIssuePage from './pages/ReportIssuePage.jsx'
import IssuesDashboardPage from './pages/IssuesDashboardPage.jsx'
import IssueDetailsPage from './pages/IssueDetailsPage.jsx'
import CommunityPage from './pages/CommunityPage.jsx'
import RewardsPage from './pages/RewardsPage.jsx'
import ResourcesPage from './pages/ResourcesPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/report" element={<ReportIssuePage />} />
          <Route path="/issues" element={<IssuesDashboardPage />} />
          <Route path="/issues/:id" element={<IssueDetailsPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route
            path="*"
            element={
              <div className="space-y-3">
                <p className="text-sm font-semibold text-slate-50">Page not found</p>
                <p className="text-sm text-slate-300">
                  This route is not wired in the demo. Use the navigation bar above to explore the
                  main flows.
                </p>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
