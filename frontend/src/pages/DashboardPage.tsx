import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import PrimaryButton from '../components/PrimaryButton';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const user = typeof window !== 'undefined' ? localStorage.getItem('user') : null;
  const parsedUser = user ? JSON.parse(user) : null;

  return (
    <Layout>
      <div className="mt-4 grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)] items-start">
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h1 className="text-2xl font-semibold text-slate-900 mb-2">
            {parsedUser ? `Hello, ${parsedUser.name}` : 'Healthcare ML Dashboard'}
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Use this workspace to record symptom descriptions and get quick, ML-powered insights.
            Each check is stored securely so you can review your history or export a PDF report.
          </p>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton onClick={() => navigate('/symptoms')}>
              Check new symptoms
            </PrimaryButton>
            <button
              onClick={() => navigate('/history')}
              className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
            >
              View history
            </button>
          </div>
        </section>
        <section className="bg-primary-600 text-white rounded-xl shadow-sm p-6 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary-400/40" />
          <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-accent/40" />
          <div className="relative">
            <h2 className="text-lg font-semibold mb-2">Clinical responsibility reminder</h2>
            <p className="text-xs text-primary-50 leading-relaxed">
              The predictions generated in this app are approximations from a small machine-learning
              model. They are not calibrated for clinical use and must never be relied on to make or
              rule out a diagnosis. Always involve a qualified healthcare professional when making
              decisions about care, escalation, or treatment.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default DashboardPage;

