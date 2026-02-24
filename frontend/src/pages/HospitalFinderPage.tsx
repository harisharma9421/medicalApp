import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import MapComponent from '../components/MapComponent';
import type { LatLng } from '../components/MapComponent';
import type { Hospital } from '../components/HospitalCard';
import HospitalCard from '../components/HospitalCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';

interface NearbyHospitalsResponse {
  center: LatLng;
  hospitals: Hospital[];
}

const HospitalFinderPage: React.FC = () => {
  const [center, setCenter] = useState<LatLng | null>(null);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords: LatLng = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setCenter(coords);
        try {
          const response = await api.get<NearbyHospitalsResponse>(
            '/maps/nearby-hospitals',
            {
              params: {
                lat: coords.lat,
                lng: coords.lng,
              },
            }
          );
          setHospitals(response.data.hospitals);
        } catch (err: any) {
          const message =
            err?.response?.data?.message ||
            'Unable to load nearby hospitals. Please try again later.';
          setError(message);
        } finally {
          setLoading(false);
        }
      },
      (geoError) => {
        setLoading(false);
        if (geoError.code === geoError.PERMISSION_DENIED) {
          setError('Location permission was denied. Enable it to see nearby hospitals.');
        } else {
          setError('Unable to determine your location.');
        }
      }
    );
  }, []);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Nearby hospital finder</h1>
            <p className="text-sm text-slate-600">
              Use your current location to discover nearby hospitals and open emergency facilities.
            </p>
          </div>
        </div>

        {loading && (
          <div className="rounded-xl border border-slate-200 bg-white py-12">
            <LoadingSpinner label="Locating you and searching nearby hospitals..." />
          </div>
        )}

        {error && !loading && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
            {error}
          </div>
        )}

        {!loading && !error && center && (
          <div className="space-y-4">
            <MapComponent center={center} hospitals={hospitals} />
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-600">
                Showing {hospitals.length} hospitals within ~5km of your current location.
              </p>
            </div>
            {hospitals.length === 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-xs text-slate-600">
                No nearby hospitals were returned for this area. If you believe this is an error,
                try again later or search directly in your maps application.
              </div>
            )}
            {hospitals.length > 0 && (
              <div className="grid gap-3 md:grid-cols-2">
                {hospitals.map((hospital) => (
                  <HospitalCard key={hospital.placeId} hospital={hospital} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default HospitalFinderPage;

