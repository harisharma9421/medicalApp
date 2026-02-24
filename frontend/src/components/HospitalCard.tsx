import React from 'react';

export interface Hospital {
  placeId: string;
  name: string;
  address: string;
  rating: number | null;
  userRatingsTotal: number | null;
  openNow: boolean | null;
  googleMapsUrl: string;
  location: {
    lat: number | null;
    lng: number | null;
  };
}

interface HospitalCardProps {
  hospital: Hospital;
}

const HospitalCard: React.FC<HospitalCardProps> = ({ hospital }) => {
  const { name, address, rating, userRatingsTotal, openNow, googleMapsUrl } = hospital;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-900">{name}</h3>
        {openNow !== null && (
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
              openNow
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'
            }`}
          >
            {openNow ? 'Open now' : 'Closed'}
          </span>
        )}
      </div>
      <p className="text-xs text-slate-600">{address}</p>
      <div className="flex items-center justify-between text-xs text-slate-600 mt-1">
        <div className="flex items-center gap-1">
          {rating !== null && (
            <span className="font-semibold text-amber-600">{rating.toFixed(1)}</span>
          )}
          {userRatingsTotal !== null && (
            <span className="text-slate-500">({userRatingsTotal} reviews)</span>
          )}
        </div>
        <button
          type="button"
          onClick={() => window.open(googleMapsUrl, '_blank')}
          className="inline-flex items-center rounded-md border border-primary-600 bg-white px-2 py-1 text-[11px] font-medium text-primary-700 hover:bg-primary-50"
        >
          Get directions
        </button>
      </div>
    </div>
  );
};

export default HospitalCard;

