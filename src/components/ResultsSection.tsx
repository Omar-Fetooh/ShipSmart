import type { ReactNode } from "react";
import { CourierCard } from "./CourierCard";
import {
    ResultsContainer,
    GridContainer,
    Title,
    SkeletonCardWrapper,
    SkeletonHeader,
    SkeletonLogo,
    SkeletonContent,
    SkeletonText,
    SkeletonDivider,
    SkeletonFooter,
    EmptyMessage
} from "./ResultsSection.styles";

interface CourierResult {
    id: string; 
    name: string;
    logo: ReactNode;
    basePrice: number;
    tax: number;
    totalPrice: number;
    deliveryDays: string;
}

interface ResultsSectionProps {
    results: CourierResult[] | null;
    loading: boolean;
}

function SkeletonCard() {
    return (
        <SkeletonCardWrapper>
            <SkeletonHeader>
                <SkeletonLogo />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <SkeletonText width="100px" height="12px" />
                    <SkeletonText width="60px" height="10px" />
                </div>
            </SkeletonHeader>
            <SkeletonContent>
                <SkeletonText width="100%" height="10px" />
                <SkeletonText width="100%" height="10px" />
                <SkeletonDivider />
                <SkeletonFooter>
                    <SkeletonText width="40px" height="12px" />
                    <SkeletonText width="80px" height="24px" />
                </SkeletonFooter>
            </SkeletonContent>
        </SkeletonCardWrapper>
    );
}

export function ResultsSection({ results, loading }: ResultsSectionProps) {
    console.log("results",results);


    if (!loading && !results) return null;

    if (!loading && results && results.length === 0) {
        return (
            <ResultsContainer>
                <Title>No rates found</Title>
                <EmptyMessage>
                    No available couriers for this route. <br />
                    Try changing the package dimensions or weight.
                </EmptyMessage>
            </ResultsContainer>
        );
    }

    const cheapestId = results?.length
        ? results.reduce((min, c) => (c.totalPrice < min.totalPrice ? c : min), results[0]).id
        : null;

    const fastestId = results?.length
        ? results.reduce((min, c) => {
            const minDays = parseInt(min.deliveryDays); 
            const curDays = parseInt(c.deliveryDays);
            return curDays < minDays ? c : min;
        }, results[0]).id
        : null;

    return (
        <ResultsContainer>
            <Title>
                {loading ? "Finding best rates..." : `${results?.length || 0} rates found`}
            </Title>
            <GridContainer>
                {loading
                    ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
                    : results?.map((courier) => (
                        <CourierCard
                            key={courier.id}
                            courier={courier}
                            isCheapest={courier.id === cheapestId}
                            isFastest={courier.id === fastestId && courier.id !== cheapestId}
                        />
                    ))}
            </GridContainer>
        </ResultsContainer>
    );
}

export default ResultsSection;