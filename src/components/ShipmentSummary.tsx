import { ArrowRight, Globe, MapPin, Weight } from "lucide-react";
import { useQuote } from "../contexts/QuoteContext";
import {
    SummaryCard,
    SummaryHeader,
    SummarySection,
    SummaryItem,
    IconWrapper,
    ItemContent,
    ItemLabel,
    ItemValue,
    Divider,
    BadgeWrapper,
    Badge,
    EmptyState
} from "./ShipmentSummary.styles";

export default function ShipmentSummary() {
    const { quoteData } = useQuote();

    const hasOrigin = !!(quoteData.originCountryName || quoteData.originCityName);
    const hasDestination = !!(quoteData.destinationCountryName || quoteData.destinationCityName);
    const hasRoute = !!(quoteData.originCountryName && quoteData.destinationCountryName);
    const isDomestic = hasRoute && quoteData.originCountryName === quoteData.destinationCountryName;

    return (
        <SummaryCard>
            <SummaryHeader>
                <Globe />
                Shipment Summary
            </SummaryHeader>

            {!hasOrigin && !hasDestination ? (
                <EmptyState>Fill in the form to see your shipment summary.</EmptyState>
            ) : (
                <SummarySection>
                    {hasOrigin && (
                        <SummaryItem>
                            <IconWrapper>
                                <MapPin />
                            </IconWrapper>
                            <ItemContent>
                                <ItemLabel>From</ItemLabel>
                                <ItemValue>
                                    {quoteData.originCityName || "—"}, {quoteData.originCountryName || "—"}
                                </ItemValue>
                            </ItemContent>
                        </SummaryItem>
                    )}

                    {hasRoute && (
                        <Divider>
                            <ArrowRight style={{ transform: 'rotate(90deg)' }} />
                        </Divider>
                    )}

                    {hasDestination && (
                        <SummaryItem>
                            <IconWrapper>
                                <MapPin />
                            </IconWrapper>
                            <ItemContent>
                                <ItemLabel>To</ItemLabel>
                                <ItemValue>
                                    {quoteData.destinationCityName || "—"}, {quoteData.destinationCountryName || "—"}
                                </ItemValue>
                            </ItemContent>
                        </SummaryItem>
                    )}

                    {quoteData.weight > 0 && (
                        <SummaryItem>
                            <IconWrapper>
                                <Weight />
                            </IconWrapper>
                            <ItemContent>
                                <ItemLabel>Weight</ItemLabel>
                                <ItemValue>{quoteData.weight} kg</ItemValue>
                            </ItemContent>
                        </SummaryItem>
                    )}

                    {hasRoute && (
                        <BadgeWrapper>
                            <Badge $isDomestic={isDomestic}>
                                {isDomestic ? "Domestic" : "International"} Shipping
                            </Badge>
                        </BadgeWrapper>
                    )}
                </SummarySection>
            )}
        </SummaryCard>
    );
}