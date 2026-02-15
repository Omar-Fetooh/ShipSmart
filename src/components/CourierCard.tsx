import { Clock } from "lucide-react";
import {
    CardContainer,
    BadgesContainer,
    Badge,
    Header,
    LogoWrapper,
    InfoWrapper,
    CourierName,
    DeliveryInfo,
    PricingContainer,
    PriceRow,
    PriceLabel,
    PriceValue,
    Divider,
    TotalRow,
    TotalLabel,
    TotalValue
} from "./CourierCard.styles";

interface CourierResult {
    name: string;
    logo: React.ReactNode;
    basePrice: number;
    tax: number;
    totalPrice: number;
    deliveryDays: string;
}

interface CourierCardProps {
    courier: CourierResult;
    isCheapest: boolean;
    isFastest: boolean;
}

export function CourierCard({ courier, isCheapest, isFastest }: CourierCardProps) {
    return (
        <CardContainer $isCheapest={isCheapest} $isFastest={isFastest}>
            <BadgesContainer>
                {isCheapest && (
                    <Badge $type="success">
                        Best Price
                    </Badge>
                )}
                {isFastest && (
                    <Badge $type="primary">
                        Fastest
                    </Badge>
                )}
            </BadgesContainer>

            <Header>
                <LogoWrapper>
                    {courier.logo}
                </LogoWrapper>
                <InfoWrapper>
                    <CourierName>{courier.name}</CourierName>
                    <DeliveryInfo>
                        <Clock size={12} />
                        <span>{courier.deliveryDays}</span>
                    </DeliveryInfo>
                </InfoWrapper>
            </Header>

            <PricingContainer>
                <PriceRow>
                    <PriceLabel>Base Price</PriceLabel>
                    <PriceValue>{courier.basePrice.toFixed(2)} EGP </PriceValue>
                </PriceRow>
                <PriceRow>
                    <PriceLabel>Tax</PriceLabel>
                    <PriceValue>{courier.tax.toFixed(2)} EGP </PriceValue>
                </PriceRow>
                <Divider />
                <TotalRow>
                    <TotalLabel>Total</TotalLabel>
                    <TotalValue>{courier.totalPrice.toFixed(2)} EGP </TotalValue>
                </TotalRow>
            </PricingContainer>
        </CardContainer>
    );
}