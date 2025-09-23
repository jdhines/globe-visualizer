import { useEffect, useRef } from 'react'
import Globe from 'globe.gl'

function App() {
    const globeRef = useRef<HTMLDivElement>(null)
    const globeInstance = useRef<any>(null)

    useEffect(() => {
        if (!globeRef.current || globeInstance.current) return

        const globe = new Globe(globeRef.current)
            .globeImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-dark.jpg')
            .backgroundColor('rgba(0,0,0,0)')
            .width(window.innerWidth)
            .height(window.innerHeight)

        globeInstance.current = globe

        const handleResize = () => {
            globe.width(window.innerWidth).height(window.innerHeight)
        }

        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
            if (globeInstance.current) {
                globeInstance.current = null
            }
        }
    }, [])

    return (
        <div className="w-full h-screen bg-black overflow-hidden">
            <div ref={globeRef} className="w-full h-full" />
        </div>
    )
}

export default App