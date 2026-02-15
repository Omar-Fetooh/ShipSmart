import SiteBar from "../components/siteBar"
import { StyledIndexContainer, StyledIndexDiv } from "./index.styles"
import { ShippingForm } from "../components/form/ShippingForm/ShippingForm"
import ShipmentSummary from "../components/ShipmentSummary"
import ResultsSection from "../components/ResultsSection"
import { useCallback, useState } from "react"
import type { ReactNode } from "react";
import { generateMockResults } from "../data/couriers"
import { useQuote } from "../contexts/QuoteContext"
interface CourierResult {
    id: string;
    name: string;
    logo: ReactNode;
    basePrice: number;
    tax: number;
    totalPrice: number;
    deliveryDays: string;
}

const Index = () => {
    const [results, setResults] = useState<CourierResult[] | null>(null);
    const [loading, setLoading] = useState(false);
    const {quoteData} = useQuote()


    const handleSearch = useCallback(() => {
        setLoading(true);
        setResults(null);
        setTimeout(() => {
            const isDomestic = quoteData.originCountryName === quoteData.destinationCountryName;
            setResults(generateMockResults(isDomestic));
            setLoading(false);
        }, 1800);
    }, [quoteData.originCountryName, quoteData.destinationCountryName]);


    return (
        <StyledIndexDiv>
            <SiteBar />
            <StyledIndexContainer>
                <ShippingForm onSearch={handleSearch}/>
                <ShipmentSummary />
            </StyledIndexContainer>
            <ResultsSection results={results} loading={loading} />
        </StyledIndexDiv>
    )
}

export default Index