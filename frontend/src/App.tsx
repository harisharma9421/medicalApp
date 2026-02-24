import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import SymptomFormPage from './pages/SymptomFormPage';
import HistoryPage from './pages/HistoryPage';
import HospitalFinderPage from './pages/HospitalFinderPage';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/symptoms"
        element={
          <ProtectedRoute>
            <SymptomFormPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <HistoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hospital-finder"
        element={
          <ProtectedRoute>
            <HospitalFinderPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/"
        element={
          <Layout>
            <div className="max-w-3xl mx-auto mt-10 bg-white/90 backdrop-blur rounded-2xl shadow-sm border border-slate-200 p-8">
              <h1 className="text-3xl font-semibold text-slate-900 mb-3">
                AI-powered healthcare symptom intelligence
              </h1>
              <p className="text-sm text-slate-600 mb-4">
                Capture symptoms, explore ML-driven condition suggestions, export clinician-friendly
                PDF reports, and discover nearby hospitals — all in a single secure workspace.
              </p>
              <p className="text-xs text-slate-500">
                This is a demonstration SaaS application. It does not provide medical diagnosis or
                treatment and must not be used as a substitute for professional medical advice.
              </p>
            </div>
          </Layout>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;

