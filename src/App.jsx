import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GlobeComponent from "./components/GlobeCountries";
import GlobeComponentHex from "./components/GlobeHexPolygons";
import GlobeComponentSpikes from "./components/GlobeSpikes";
import Sites from "./Sites";
import Navigation from "./components/Navigation";

export default function App() {
    return (
        <BrowserRouter>
            <Navigation />
            <Routes>
                <Route path="/" element={<GlobeComponent />} />
                <Route path="/hex" element={<GlobeComponentHex />} />
                <Route path="/spikes" element={<GlobeComponentSpikes />} />
                <Route path="/sites" element={<Sites />} />
            </Routes>
        </BrowserRouter>
    );
}