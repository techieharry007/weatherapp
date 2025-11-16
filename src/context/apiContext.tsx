import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { storage } from '../utils/helper';

type APIContextType = {
  weatherReport: any[] | [];
  getWeather: (params: string) => void;
  setWeatherReport?: React.Dispatch<React.SetStateAction<any[]>>;
  loading?: boolean;
  currentData?: Record<string, any>;
  handleCurrentData: (params: Record<string, any>) => void;
};

const APIContext = createContext<APIContextType | undefined>(undefined);

const WEATHER_WS_URL =
  'http://api.weatherapi.com/v1/forecast.json?key=5d2662b0cf8049c2a9625958251611&q=';

type APIContextProviderProps = {
  children: ReactNode;
};

export const APIContextProvider: React.FC<APIContextProviderProps> = ({
  children,
}) => {
  const [weatherReport, setWeatherReport] = useState<
    {
      current: Record<string, any>;
      location: Record<string, any>;
      forecast: Record<string, any>;
      forecastday: Record<string, any>[];
    }[]
  >([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [currentData, setCurrentData] = React.useState<Record<string, any>>();

  async function getWeather(params: string) {
    setLoading(true);
    try {
      const response = await fetch(WEATHER_WS_URL + params + '&days=8');
      const json = await response.json();
      setWeatherReport(json);
      setToLocalStorage(json);
      if (json?.forecast?.forecastday?.length) {
        const forecastday = json?.forecast?.forecastday[0];
        setCurrentData(forecastday);
      }
    } catch (error) {
      console.error(error);
      getFromLocalStorage();
    } finally {
      setLoading(false);
    }
  }

  function handleCurrentData(params: Record<string, any>) {
    setCurrentData(params);
  }

  function getFromLocalStorage() {
    let data = storage.getString('weatherData');
    data = JSON.parse(data || '{}');
    setCurrentData(data);
    if (data?.forecast?.forecastday?.length) {
      const forecastday = data?.forecast?.forecastday[0];
      setCurrentData(forecastday);
    }
  }

  function setToLocalStorage(data: Record<string, any>) {
    storage.set('weatherData', JSON.stringify(data));
  }

  useEffect(() => {
    getWeather('ludhiana');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <APIContext.Provider
      value={{
        weatherReport,
        getWeather,
        loading,
        currentData,
        handleCurrentData,
      }}
    >
      {children}
    </APIContext.Provider>
  );
};

export const useAPIContext = (): APIContextType => {
  const context = useContext(APIContext);
  if (!context) {
    throw new Error('useAPIContext must be used within a APIContextProvider');
  }
  return context;
};
