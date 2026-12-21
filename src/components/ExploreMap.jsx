import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';

function createMonasteryIcon(isSelected) {
  const ringColor = isSelected ? '#D7B98E' : '#FCF9F3';
  const fillColor = isSelected ? '#57212D' : '#722F3D';
  const size = isSelected ? 38 : 32;

  return L.divIcon({
    className: 'monastra-custom-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        border-radius: 9999px;
        background: ${fillColor};
        border: 2.5px solid ${ringColor};
        box-shadow: 0 8px 20px rgba(41, 38, 36, 0.38);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 200ms ease;
      ">
        <div style="
          width: 9px;
          height: 9px;
          border-radius: 9999px;
          background: #D7B98E;
        "></div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2) - 4],
  });
}

export default function ExploreMap({ monasteries, selectedId, onSelect }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const navigate = useNavigate();

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [27.32, 88.42],
      zoom: 10,
      zoomControl: false,
      scrollWheelZoom: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;
    markersLayerRef.current = markersLayer;

    // Handle React Router navigation from popup link clicks
    const handlePopupClick = (event) => {
      const target = event.target.closest('[data-monastery-slug]');
      if (target) {
        event.preventDefault();
        const slug = target.getAttribute('data-monastery-slug');
        if (slug) {
          navigate(`/explore/${slug}`);
        }
      }
    };

    const containerEl = mapContainerRef.current;
    containerEl.addEventListener('click', handlePopupClick);

    return () => {
      containerEl.removeEventListener('click', handlePopupClick);
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, [navigate]);

  // Update markers whenever filtered monasteries or selection changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    if (!monasteries || monasteries.length === 0) {
      map.setView([27.32, 88.42], 10);
      return;
    }

    const bounds = [];

    monasteries.forEach((monastery) => {
      const isSelected = monastery.id === selectedId;
      const marker = L.marker(monastery.coordinates, {
        icon: createMonasteryIcon(isSelected),
        title: monastery.name,
      });

      const popupHtml = `
        <div style="min-width: 215px; padding: 6px 4px; font-family: 'DM Sans', sans-serif;">
          <p style="margin: 0 0 4px; font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: #722F3D; font-weight: 600;">
            ${monastery.district}
          </p>
          <h4 style="margin: 0 0 4px; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 20px; font-weight: 600; color: #292624; line-height: 1.15;">
            ${monastery.name}
          </h4>
          <p style="margin: 0 0 12px; font-size: 12px; color: #5C544E;">
            ${monastery.founded}
          </p>
          <a
            href="/explore/${monastery.slug}"
            data-monastery-slug="${monastery.slug}"
            style="
              display: inline-flex;
              align-items: center;
              gap: 6px;
              background: #722F3D;
              color: #FCF9F3;
              padding: 7px 14px;
              border-radius: 9999px;
              font-size: 11px;
              letter-spacing: 0.1em;
              text-transform: uppercase;
              text-decoration: none;
              font-weight: 500;
            "
          >
            View Profile &rarr;
          </a>
        </div>
      `;

      marker.bindPopup(popupHtml, {
        className: 'monastra-map-popup',
        maxWidth: 270,
      });

      marker.on('click', () => {
        if (onSelect) {
          onSelect(monastery.id);
        }
      });

      marker.addTo(layer);
      bounds.push(monastery.coordinates);

      if (isSelected) {
        marker.openPopup();
      }
    });

    if (bounds.length === 1) {
      map.setView(bounds[0], 13, { animate: true });
    } else {
      map.fitBounds(bounds, { padding: [46, 46], maxZoom: 12 });
    }
  }, [monasteries, selectedId, onSelect]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold/45 bg-ivory shadow-[var(--shadow-editorial)]">
      <div
        ref={mapContainerRef}
        aria-label="Interactive map of Sikkim monasteries"
        className="h-[380px] sm:h-[440px] lg:h-[500px] w-full z-10"
      />
      <div className="pointer-events-none absolute top-4 left-4 z-20 rounded-full border border-gold/50 bg-cream/92 backdrop-blur-sm px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-charcoal shadow-sm">
        Sikkim Sacred Geography · {monasteries.length}{' '}
        {monasteries.length === 1 ? 'Site' : 'Sites'}
      </div>
    </div>
  );
}
