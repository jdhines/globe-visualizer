import { useEffect, useRef } from 'react'
import Globe from 'globe.gl'
import { useNavigate } from 'react-router-dom';
import { useGlobeData } from '../contexts/GlobeDataContext';

function GlobeComponent() {
    const globeRef = useRef(null)
    const globeInstance = useRef(null)
    const navigate = useNavigate();
    const { spikesData } = useGlobeData();

    useEffect(() => {
        if (!globeRef.current || globeInstance.current) return;

        const globe = new Globe(globeRef.current)
            .globeImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg')
            .pointsData(spikesData)
            .pointAltitude('altitude')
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