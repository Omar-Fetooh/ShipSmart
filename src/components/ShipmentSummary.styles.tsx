import styled from "styled-components";

export const SummaryCard = styled.div`
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  border: 1px solid #e5e7eb;
  width: 100%;
  max-width: 350px;
  height: fit-content;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const SummaryHeader = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #111827;
  margin: 0;

  svg {
    color: #2563eb;
    width: 1rem;
    height: 1rem;
  }
`;

export const SummarySection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const SummaryItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`;

export const IconWrapper = styled.div`
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 1rem;
    height: 1rem;
    color: #374151;
  }
`;

export const ItemContent = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ItemLabel = styled.p`
  font-size: 0.75rem;
  color: #6b7280;
  margin: 0;
  line-height: 1;
`;

export const ItemValue = styled.p`
  font-size: 0.875rem;
  font-weight: 500;
  color: #111827;
  margin: 0.25rem 0 0 0;
`;

export const Divider = styled.div`
  display: flex;
  justify-content: center;
  color: #9ca3af;
  
  svg {
    width: 1rem;
    height: 1rem;
  }
`;

export const BadgeWrapper = styled.div`
  padding-top: 1rem;
  border-top: 1px solid #f3f4f6;
`;

export const Badge = styled.span<{ $isDomestic?: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  background-color: ${props => props.$isDomestic ? '#ecfdf5' : '#eff6ff'};
  color: ${props => props.$isDomestic ? '#059669' : '#1d4ed8'};
`;

export const EmptyState = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
`;