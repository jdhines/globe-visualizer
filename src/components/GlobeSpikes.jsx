import { useEffect, useRef, useMemo } from 'react'
import Globe from 'globe.gl'
import { useNavigate } from 'react-router-dom';

function GlobeComponent() {
    const globeRef = useRef(null)
    const globeInstance = useRef(null)
    const countriesDataRef = useRef(null)
    const navigate = useNavigate();

    // Gen random data
    const N = 30;
    const altitude = Math.random() / 3;
    const gData = useMemo(() => [...Array(N).keys()].map(() => ({
      lat: (Math.random() - 0.5) * 180,
      lng: (Math.random() - 0.5) * 360,
      color: ['red', 'white', 'blue', 'green'][Math.round(Math.random() * 3)]
    })), []);

    useEffect(() => {
        if (!globeRef.current || globeInstance.current) return;

        const globe = new Globe(globeRef.current)
            .globeImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg')
            .pointsData(gData)
            .pointAltitude(altitude)
            .pointRadius(1)
            .pointColor('color')
            .pointLabel(({ properties: d }) => {
                return `<b>Point Label</b>`;
            })
            .onPointClick((point) => {
                navigate('/sites', { state: { bbox:point?.bbox } });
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
    }, [navigate]);

    return (
        <div className="w-full h-screen bg-black overflow-hidden">
            <div ref={globeRef} className="w-full h-full" />
        </div>
    )
}

export default GlobeComponent;