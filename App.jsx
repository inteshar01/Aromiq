import React from 'react'.
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PerfumeProvider } from './context/PerfumeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Discover from './pages/Discover';
import Results from './pages/Results';
import Catalogue from './pages/Catalogue';
import PerfumeDetails from './pages/PerfumeDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import PerfumeForm from './pages/PerfumeForm';

function App() {
  return (
    <AuthProvider>
      <PerfumeProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/results" element={<Results />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/perfume/:id" element={<PerfumeDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/add" element={<ProtectedRoute adminOnly><PerfumeForm /></ProtectedRoute>} />
          <Route path="/admin/edit/:id" element={<ProtectedRoute adminOnly><PerfumeForm /></ProtectedRoute>} />
          <Route path="*" element={<main className="container section empty-state"><h1>Page not found</h1><a className="btn" href="/">Return home</a></main>} />
        </Routes>
        <Footer />
      </PerfumeProvider>
    </AuthProvider>
  );
}

export default App;
