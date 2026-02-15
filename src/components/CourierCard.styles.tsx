import styled from "styled-components";

export const CardContainer = styled.div<{ $isCheapest: boolean; $isFastest: boolean }>`
    position: relative;
    background-color: white;
    border-radius: 1rem;
    padding: 1.25rem;
    border: 1px solid ${props => props.$isCheapest || props.$isFastest ? 'rgba(37, 99, 235, 0.3)' : '#e5e7eb'};
    box-shadow: ${props => props.$isCheapest || props.$isFastest ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none'};
    transition: all 0.2s;
    
    &:hover {
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        border-color: rgba(37, 99, 235, 0.2);
    }
`;

export const BadgesContainer = styled.div`
    position: absolute;
    top: -10px;
    right: 1rem;
    display: flex;
    gap: 0.5rem;
`;

export const Badge = styled.span<{ $type: 'success' | 'primary' }>`
    display: inline-flex;
    align-items: center;
    padding: 0.125rem 0.625rem;
    border-radius: 9999px;
    font-size: 11px;
    font-weight: 600;
    background-color: ${props => props.$type === 'success' ? '#10b981' : '#2563eb'};
    color: white;
`;

export const Header = styled.div`
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
`;

export const LogoWrapper = styled.div`
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 0.75rem;
    background-color: #f3f4f6;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
`;

export const InfoWrapper = styled.div`
    display: flex;
    flex-direction: column;
`;

export const CourierName = styled.h4`
    font-weight: 600;
    color: #1f2937;
    font-size: 0.875rem;
    margin: 0;
`;

export const DeliveryInfo = styled.div`
    display: flex;
    align-items: center;
    gap: 0.25rem;
    color: #6b7280;
    
    svg {
        width: 0.75rem;
        height: 0.75rem;
    }

    span {
        font-size: 0.75rem;
    }
`;

export const PricingContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
`;

export const PriceRow = styled.div`
    display: flex;
    justify-content: space-between;
    font-size: 0.875rem;
`;

export const PriceLabel = styled.span`
    color: #6b7280;
`;

export const PriceValue = styled.span`
    color: #1f2937;
`;

export const Divider = styled.div`
    border-top: 1px solid #e5e7eb;
    margin: 0.5rem 0;
`;

export const TotalRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

export const TotalLabel = styled.span`
    font-size: 0.875rem;
    font-weight: 500;
    color: #1f2937;
`;

export const TotalValue = styled.span`
    font-size: 1.25rem;
    font-weight: 700;
    color: #2563eb;
`;
