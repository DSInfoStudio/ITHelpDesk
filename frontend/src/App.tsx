import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CreateTicketPage from './pages/CreateTicketPage';
import ViewTicketsPage from './pages/ViewTicketsPage';
import ITDashboardPage from './pages/ITDashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/"        element={<HomePage />} />
          <Route path="/create"  element={<CreateTicketPage />} />
          <Route path="/tickets" element={<ViewTicketsPage />} />
          <Route path="/it"      element={<ITDashboardPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}