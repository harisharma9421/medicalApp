import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';

interface HistoryItem {
  _id: string;
  symptomText: string;
  condition: string;
  confidence: number;
  advice: string;
  createdAt: string;
}

const HistoryPage: React.FC = () => {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get<HistoryItem[]>('/symptoms/history');
        setItems(response.data);
      } catch (err: any) {
        const message =
          err?.response?.data?.message || 'Unable to load history. Please try again later.';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const handleDownload = (id: string) => {
    const token = localStorage.getItem('token');
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    // Use a plain window.open with token parameter for simplicity
    const url = `${baseUrl}/symptoms/report/${id}?token=${encodeURIComponent(token || '')}`;
    window.open(url, '_blank');
  };

  return (
    <Layout>
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h1 className="text-xl font-semibold text-slate-900 mb-2">Symptom history</h1>
        <p className="text-sm text-slate-600 mb-4">
          Each entry represents a previous symptom check performed using the ML assistant.
        </p>
        {loading && <p className="text-xs text-slate-500">Loading your history...</p>}
        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}
        {!loading && !error && items.length === 0 && (
          <p className="text-xs text-slate-500">No symptom checks recorded yet.</p>
        )}
        {!loading && !error && items.length > 0 && (
          <div className="mt-2 divide-y divide-slate-100">
            {items.map((item) => (
              <div key={item._id} className="py-3 flex flex-col md:flex-row md:items-center gap-3">
                <div className="flex-1">
                  <p className="text-xs text-slate-500">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                  <p className="text-sm font-medium text-slate-900 mt-0.5">
                    {item.condition}{' '}
                    <span className="text-xs text-slate-500">
                      ({(item.confidence * 100).toFixed(1)}% confidence)
                    </span>
                  </p>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                    {item.symptomText}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <button
                    onClick={() => handleDownload(item._id)}
                    className="inline-flex items-center rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50"
                  >
                    Download PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default HistoryPage;

