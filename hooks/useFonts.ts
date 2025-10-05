import { useFonts } from 'expo-font';

interface FontConfig {
  [fontName: string]: any;
}

const defaultFonts: FontConfig = {
  Merriweather: require('../assets/fonts/Merriweather-VariableFont.ttf'),
  SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
};

export const useAppFonts = (customFonts?: FontConfig) => {
  const fontsToLoad = customFonts ? { ...defaultFonts, ...customFonts } : defaultFonts;
  
  const [fontsLoaded, fontError] = useFonts(fontsToLoad);

  return {
    fontsLoaded,
    fontError,
    isLoading: !fontsLoaded && !fontError,
  };
};

// Hook for specific font loading
export const useMerriweatherFont = () => {
  return useAppFonts({
    Merriweather: require('../assets/fonts/Merriweather-VariableFont.ttf'),
  });
};

// Hook for SpaceMono font
export const useSpaceMonoFont = () => {
  return useAppFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });
};

export const useIBMPlexSansFont = () => {
  return useAppFonts({
    IBMPlexSans: require('../assets/fonts/IBMPlexSans-Regular.ttf'),
  });
};


