import { useEffect, useRef } from 'react'
import Globe from 'globe.gl'
import { useNavigate } from 'react-router-dom';
import { useGlobeData } from '../contexts/GlobeDataContext';

function GlobeComponent() {
    const globeRef = useRef(null)
    const globeInstance = useRef(null)
    const navigate = useNavigate();
    const { pinsData } = useGlobeData();

    const markerSvg = `<svg viewBox="-4 0 36 36">
    <path fill="currentColor" d="M14,0 C21.732,0 28,5.641 28,12.6 C28,23.963 14,36 14,36 C14,36 0,24.064 0,12.6 C0,5.641 6.268,0 14,0 Z"></path>
    <circle fill="black" cx="14" cy="14" r="7"></circle>
  </svg>`;
    

    useEffect(() => {
        if (!globeRef.current || globeInstance.current) return;

        const globe = new Globe(globeRef.current)
            .globeImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg')
            .htmlElementsData(pinsData)
            .htmlElement(d => {
                const el = document.createElement('div');
                    el.innerHTML = markerSvg;
                    el.style.color = d.color;
                    el.style.width = `${d.size}px`;
                    el.style.transition = 'opacity 250ms';

                    el.style['pointer-events'] = 'auto';
                    el.style.cursor = 'pointer';
                    el.onclick = () => navigate('/sites', { state: { pin: d } });
                    return el;
                })
            .htmlElementVisibilityModifier((el, isVisible) => el.style.opacity = isVisible ? 1 : 0);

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
    }, [navigate, pinsData]);

    return (
        <div className="w-full h-screen bg-black overflow-hidden">
            <div ref={globeRef} className="w-full h-full" />
        </div>
    )
}

export default GlobeComponent;