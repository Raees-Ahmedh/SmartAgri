import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandOwnerLayout from './components/LandOwnerLayout';
import DashboardPage from './pages/DashboardPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import MarketplacePage from './pages/MarketplacePage';
import RegisterPage from './pages/RegisterPage';
import MyFarms from './pages/farms/MyFarms';
import AddFarm from './pages/farms/AddFarm';
import EditFarm from './pages/farms/EditFarm';
import FarmDetails from './pages/farms/FarmDetails';
import MyCrops from './pages/crops/MyCrops';
import AddCrop from './pages/crops/AddCrop';
import EditCrop from './pages/crops/EditCrop';
import CropDetails from './pages/crops/CropDetails';

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app-shell">
            <Navbar />
            <HomePage />
          </div>
        }
      />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/marketplace" element={<MarketplacePage />} />
      <Route
        path="/dashboard/trader"
        element={
          <DashboardPage
            title="Trader Dashboard"
            role="Trader"
            summary="Manage products, trade opportunities, and marketplace activity."
            primaryLink="/marketplace"
            primaryLabel="Open marketplace"
            highlights={[
              {
                title: 'Market listings',
                description: 'Track product listings and trading opportunities in one place.',
              },
              {
                title: 'Buyer activity',
                description: 'Review interest from land owners and buyers across the platform.',
              },
            ]}
          />
        }
      />
      <Route
        path="/dashboard/land-owner"
        element={
          <DashboardPage
            title="Land Owner Dashboard"
            role="Land Owner"
            summary="Manage land resources, collaborations, and service requests."
            primaryLink="/marketplace"
            primaryLabel="Browse marketplace"
            highlights={[
              {
                title: 'Land opportunities',
                description: 'Organize land access, availability, and partnership requests.',
              },
              {
                title: 'Farming support',
                description: 'Coordinate the services and tools that support your land use.',
              },
            ]}
          />
        }
      />
      <Route
        path="/dashboard/admin"
        element={
          <DashboardPage
            title="Admin Dashboard"
            role="Admin"
            summary="Review platform activity, users, and system operations."
            primaryLink="/marketplace"
            primaryLabel="Open platform view"
            highlights={[
              {
                title: 'User oversight',
                description: 'Monitor registered traders and land owners across the system.',
              },
              {
                title: 'Platform control',
                description: 'Maintain the marketplace and administrative workflows.',
              },
            ]}
          />
        }
      />
      <Route path="/landowner" element={<LandOwnerLayout />}>
        <Route index element={<Navigate to="/landowner/farms" replace />} />
        <Route path="farms" element={<MyFarms />} />
        <Route path="farms/add" element={<AddFarm />} />
        <Route path="farms/edit/:id" element={<EditFarm />} />
        <Route path="farms/:id" element={<FarmDetails />} />
        <Route path="crops" element={<MyCrops />} />
        <Route path="crops/add" element={<AddCrop />} />
        <Route path="crops/edit/:id" element={<EditCrop />} />
        <Route path="crops/:id" element={<CropDetails />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}