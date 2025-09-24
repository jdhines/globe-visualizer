import { useEffect, useRef } from 'react'
import Globe from 'globe.gl'
import { useNavigate } from 'react-router-dom';
import { useGlobeData } from '../contexts/GlobeDataContext';

function GlobeComponent() {
    const globeRef = useRef(null)
    const globeInstance = useRef(null)
    const countriesDataRef = useRef(null)
    const navigate = useNavigate();

    useEffect(() => {
        if (!globeRef.current || globeInstance.current) return;

        // Use the correct path for Vite static assets
        fetch('/src/data/countries.geojson')
            .then(res => res.json())
            .then(countriesData => {
                // Use consistent highlighting from context
                const highlightColors = ['#e11d48', '#facc15', '#22c55e']; // red, yellow, green
                const features = countriesData.features.map(f => ({ ...f }));
                const highlightCount = 10;
                const highlightIndexes = new Set();
                while (highlightIndexes.size < highlightCount) {
                    highlightIndexes.add(Math.floor(Math.random() * features.length));
                }
                features.forEach((f, i) => {
                    if (highlightIndexes.has(i)) {
                        f.properties.highlightColor = highlightColors[Math.floor(Math.random() * highlightColors.length)];
                    } else {
                        f.properties.highlightColor = '#ccc';
                    }
                });

                // Only show highlighted polygons to reduce rendering load
                // const highlightedFeatures = features.filter(f => f.properties.highlightColor !== '#ccc');
                
                countriesDataRef.current = { ...countriesData, features };

                const globe = new Globe(globeRef.current)
                    .globeImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg')
                    // .hexPolygonsData(highlightedFeatures)
                    .hexPolygonsData(features)
                    .hexPolygonResolution(2)
                    .hexPolygonMargin(0.5)
                    .hexPolygonUseDots(false)
                    .hexPolygonColor(({ properties }) => properties.highlightColor)
                    .hexPolygonLabel(({ properties: d }) => {
                        if (d.highlightColor === '#ccc') return '';
                        return `<b>${d.NAME} (${d.REGION_UN})</b> <br />Population: <i>${d.POP_EST}</i>`;
                    })
                    .onHexPolygonClick((polygon) => {
                        if (polygon.properties.highlightColor !== '#ccc') {
                            navigate('/sites', { state: { bbox: polygon.bbox } });
                        }
                    });

                globeInstance.current = globe;

                const handleResize = () => {
                    globe.width(window.innerWidth).height(window.innerHeight);
                };
                window.addEventListener('resize', handleResize);
                handleResize();

                // Cleanup
                return () => {
                    window.removeEventListener('resize', handleResize);
                    if (globeInstance.current) {
                        globeInstance.current = null;
                    }
                };
            });
    }, [navigate]);

    return (
        <div className="w-full h-screen bg-black overflow-hidden">
            <div ref={globeRef} className="w-full h-full" />
        </div>
    )
}

export default GlobeComponent;