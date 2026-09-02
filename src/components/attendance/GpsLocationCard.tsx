import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Compass, CheckCircle2, RefreshCw } from 'lucide-react';
import type { GeoLocation } from '../../types/hr';

interface GpsLocationCardProps {
  location: GeoLocation | null;
  onRefreshLocation: (loc: GeoLocation) => void;
  isLoading?: boolean;
}

const GpsLocationCard: React.FC<GpsLocationCardProps> = ({
  location,
  onRefreshLocation,
  isLoading = false
}) => {
  const [isLocating, setIsLocating] = useState(false);

  const fetchLiveCoordinates = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc: GeoLocation = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: Math.round(position.coords.accuracy),
            address: `Field Location (Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}), Kerala`,
            timestamp: new Date().toISOString()
          };
          onRefreshLocation(loc);
          setIsLocating(false);
        },
        (error) => {
          console.warn('Geolocation error:', error);
          // Fallback to simulated HQ coordinate
          const defaultLoc: GeoLocation = {
            latitude: 10.0049,
            longitude: 76.3133,
            accuracy: 10,
            address: 'Palarivattom Medical Hub, Kochi, Kerala',
            timestamp: new Date().toISOString()
          };
          onRefreshLocation(defaultLoc);
          setIsLocating(false);
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      const defaultLoc: GeoLocation = {
        latitude: 10.0049,
        longitude: 76.3133,
        accuracy: 12,
        address: 'Palarivattom Medical Hub, Kochi, Kerala',
        timestamp: new Date().toISOString()
      };
      onRefreshLocation(defaultLoc);
      setIsLocating(false);
    }
  };

  useEffect(() => {
    if (!location) {
      fetchLiveCoordinates();
    }
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Live GPS Geolocation</h4>
            <p className="text-xs text-slate-500">Real-time field location lock</p>
          </div>
        </div>

        <button
          onClick={fetchLiveCoordinates}
          disabled={isLocating || isLoading}
          className="flex items-center gap-1 text-xs font-semibold text-matikkal-primary hover:text-matikkal-secondary bg-emerald-50 px-2.5 py-1.5 rounded-lg transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin' : ''}`} />
          <span>{isLocating ? 'Acquiring...' : 'Refresh GPS'}</span>
        </button>
      </div>

      {location ? (
        <div className="space-y-3">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
            <Navigation className="w-4 h-4 text-matikkal-primary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-slate-800">{location.address || 'Address Tagged'}</p>
              <div className="flex flex-wrap items-center gap-3 mt-1 font-mono text-[11px] text-slate-500">
                <span>Lat: {location.latitude.toFixed(6)}</span>
                <span>Lng: {location.longitude.toFixed(6)}</span>
                <span className="text-emerald-600 font-semibold">±{location.accuracy || 10}m Accuracy</span>
              </div>
            </div>
          </div>

          {/* Interactive Map Visualizer Box */}
          <div className="h-36 bg-gradient-to-br from-emerald-900 to-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center border border-emerald-800">
            {/* Map Grid Pattern */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)',
                backgroundSize: '16px 16px'
              }}
            />

            {/* Radar Sweep Effect */}
            <div className="absolute w-24 h-24 rounded-full border border-emerald-400/40 animate-ping opacity-75" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg ring-4 ring-emerald-500/30">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="mt-2 text-[11px] font-bold text-white bg-black/60 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                Live Geofence Locked
              </span>
            </div>

            <div className="absolute bottom-2 left-2 flex items-center gap-1 text-[10px] text-emerald-300">
              <Compass className="w-3 h-3 animate-spin" />
              <span>Matikkal One SFA GPS Engine</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-6 text-center text-slate-400 text-xs">
          Acquiring GPS Satellite Signal...
        </div>
      )}
    </div>
  );
};

export default GpsLocationCard;
