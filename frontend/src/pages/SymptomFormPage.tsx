import React, { useState } from 'react';
import Layout from '../components/Layout';
import PrimaryButton from '../components/PrimaryButton';
import api from '../services/api';

interface SymptomResult {
  id: string;
  symptomText: string;
  condition: string;
  confidence: number;
  advice: string;
  createdAt: string;
}

const SymptomFormPage: React.FC = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SymptomResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!text.trim()) {
      setError('Please describe your symptoms before submitting.');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/symptoms/check', { text });
      setResult(response.data);
    } catch (err: any) {
      const message =
        err?.response?.data?.message || 'Unable to check symptoms at the moment.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] items-start">
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h1 className="text-xl font-semibold text-slate-900 mb-2">Check symptoms</h1>
          <p className="text-sm text-slate-600 mb-4">
            Describe your current symptoms in natural language. Include onset, severity, and any
            relevant context you consider important.
          </p>
          {error && (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="block text-sm font-medium text-slate-700">
                Symptom description<span className="text-red-500 ml-0.5">*</span>
              </label>
              <textarea
                className="block w-full min-h-[160px] rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-vertical bg-white"
                placeholder="Example: I have had a high fever, dry cough, and body aches for the last two days..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <p className="text-[11px] text-slate-500">
                Do not include personal identifiers in this field.
              </p>
            </div>
            <PrimaryButton type="submit" loading={loading}>
              Run ML check
            </PrimaryButton>
          </form>
        </section>
        <section className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
            <h2 className="text-sm font-semibold text-slate-900 mb-2">Result</h2>
            {!result && !loading && (
              <p className="text-xs text-slate-500">
                Submit a symptom description to see a model suggestion here.
              </p>
            )}
            {result && (
              <div className="space-y-2">
                <p className="text-xs text-slate-500">
                  Checked on {new Date(result.createdAt).toLocaleString()}
                </p>
                <div className="rounded-lg border border-primary-100 bg-primary-50 px-3 py-2">
                  <p className="text-xs font-medium text-primary-700 mb-1">Suggested condition</p>
                  <p className="text-sm font-semibold text-primary-900">{result.condition}</p>
                  <p className="text-xs text-primary-700 mt-1">
                    Confidence: {(result.confidence * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                  <p className="text-xs font-medium text-slate-700 mb-1">Advice</p>
                  <p className="text-xs text-slate-700 leading-relaxed">{result.advice}</p>
                </div>
              </div>
            )}
            {loading && (
              <p className="text-xs text-slate-500">Running model prediction, please wait...</p>
            )}
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-amber-200 p-4">
            <p className="text-xs text-amber-800 font-semibold mb-1">Clinical caution</p>
            <p className="text-[11px] text-amber-900 leading-relaxed">
              Automated suggestions can miss important details. If you feel very unwell, symptoms
              are rapidly worsening, or you are worried about your health, seek urgent medical
              advice irrespective of what this tool suggests.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default SymptomFormPage;

