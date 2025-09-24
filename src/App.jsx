import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GlobeComponent from "./components/GlobeCountries";
import GlobeComponentHex from "./components/GlobeHexPolygons";
import GlobeComponentSpikes from "./components/GlobeSpikes";
import GlobeComponentPins from "./components/GlobePins";
import Sites from "./Sites";
import Navigation from "./components/Navigation";
import { GlobeDataProvider } from "./contexts/GlobeDataContext";

export default function App() {
    return (
        <BrowserRouter>
            <GlobeDataProvider>
                <Navigation />
                <Routes>
                    <Route path="/" element={<GlobeComponent />} />
                    <Route path="/hex" element={<GlobeComponentHex />} />
                    <Route path="/spikes" element={<GlobeComponentSpikes />} />
                    <Route path="/pins" element={<GlobeComponentPins />} />
                    <Route path="/sites" element={<Sites />} />
                </Routes>
            </GlobeDataProvider>
        </BrowserRouter>
    );
}