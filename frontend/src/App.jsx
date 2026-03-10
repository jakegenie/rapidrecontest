import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import OverviewPage from './pages/OverviewPage';
import DetailsPage from './pages/DetailsPage';
import ApprovalsPage from './pages/ApprovalsPage';
import FormsPage from './pages/FormsPage';
import ArbitrationsPage from './pages/ArbitrationsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/overview" replace />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/details" element={<DetailsPage />} />
          <Route path="/approvals" element={<ApprovalsPage />} />
          <Route path="/forms" element={<FormsPage />} />
          <Route path="/arbitrations" element={<ArbitrationsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
