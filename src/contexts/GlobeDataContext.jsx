import React, { createContext, useContext, useMemo } from 'react';

const GlobeDataContext = createContext();

export const useGlobeData = () => {
  const context = useContext(GlobeDataContext);
  if (!context) {
    throw new Error('useGlobeData must be used within a GlobeDataProvider');
  }
  return context;
};

export const GlobeDataProvider = ({ children }) => {
  const data = useMemo(() => {
    // Generate random point data for spikes/pins
    const N_POINTS = 30;
    const N_PINS = 10;
    
    const pointsData = [...Array(N_POINTS).keys()].map(() => ({
      lat: (Math.random() - 0.5) * 180,
      lng: (Math.random() - 0.5) * 360,
      size: Math.random() / 3,
      color: ['red', 'white', 'blue', 'green'][Math.round(Math.random() * 3)]
    }));
    
    const altitude = Math.random() / 3;
    const spikesData = [...Array(N_POINTS).keys()].map(() => ({
      lat: (Math.random() - 0.5) * 180,
      lng: (Math.random() - 0.5) * 360,
      altitude,
      color: ['red', 'white', 'blue', 'green'][Math.round(Math.random() * 3)]
    }));

    const pinsData = [...Array(N_PINS).keys()].map(() => ({
      lat: (Math.random() - 0.5) * 180,
      lng: (Math.random() - 0.5) * 360,
      size: 7 + Math.random() * 30,
      color: ['red', 'white', 'blue', 'green'][Math.round(Math.random() * 3)]
    }));

    // Generate consistent country highlight selection
    const highlightColors = ['#e11d48', '#facc15', '#22c55e']; // red, yellow, green
    const highlightCount = 10;
    
    // Generate consistent random indexes for highlighting countries
    const seed = 12345; // Fixed seed for consistent results
    let random = seed;
    const seededRandom = () => {
      random = (random * 9301 + 49297) % 233280;
      return random / 233280;
    };

    const generateHighlightIndexes = (totalFeatures) => {
      const indexes = new Set();
      while (indexes.size < highlightCount) {
        indexes.add(Math.floor(seededRandom() * totalFeatures));
      }
      return indexes;
    };

    const assignHighlightColors = (features) => {
      const highlightIndexes = generateHighlightIndexes(features.length);
      return features.map((f, i) => ({
        ...f,
        properties: {
          ...f.properties,
          highlightColor: highlightIndexes.has(i) 
            ? highlightColors[Math.floor(seededRandom() * highlightColors.length)]
            : '#ccc'
        }
      }));
    };

    return {
      pointsData,
      spikesData,
      pinsData,
      highlightColors,
      highlightCount,
      assignHighlightColors
    };
  }, []);

  return (
    <GlobeDataContext.Provider value={data}>
      {children}
    </GlobeDataContext.Provider>
  );
};