import { createContext, useContext, useState, type ReactNode } from "react";

export interface Dimensions {
  length: number;
  width: number;
  height: number;
}

export interface QuoteData {
  originCountryName: string;
  originCityName: string;
  destinationCountryName: string;
  destinationCityName: string;
  weight: number;
  dimensions: Dimensions;
}

interface QuoteContextType {
  quoteData: QuoteData;
  setQuoteData: (data: Partial<QuoteData>) => void;
  updateDimensions: (dimensions: Partial<Dimensions>) => void;
  resetQuote: () => void;
}

const QuoteContext = createContext<QuoteContextType | null>(null);

const initialQuoteData: QuoteData = {
  originCountryName: "",
  originCityName: "",
  destinationCountryName: "",
  destinationCityName: "",
  weight: 0,
  dimensions: {
    length: 0,
    width: 0,
    height: 0,
  },
};

function QuoteProvider({ children }: { children: ReactNode }) {
  const [quoteData, setQuoteDataInternal] = useState<QuoteData>(initialQuoteData);

  const setQuoteData = (data: Partial<QuoteData>) => {
    setQuoteDataInternal((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const updateDimensions = (dimensions: Partial<Dimensions>) => {
    setQuoteDataInternal((prev) => ({
      ...prev,
      dimensions: {
        ...prev.dimensions,
        ...dimensions,
      },
    }));
  };

  const resetQuote = () => {
    setQuoteDataInternal(initialQuoteData);
  };

  return (
    <QuoteContext.Provider value={{ quoteData, setQuoteData, updateDimensions, resetQuote }}>
      {children}
    </QuoteContext.Provider>
  );
}

function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error("useQuote must be used within a QuoteProvider");
  }
  return context;
}

export { QuoteProvider, useQuote };