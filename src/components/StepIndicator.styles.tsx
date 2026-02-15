import styled from "styled-components";

export const IndicatorContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.25rem;
  width: 100%;
`;

export const StepWrapper = styled.div<{ $isLast?: boolean }>`
  display: flex;
  align-items: center;
  flex: ${props => (props.$isLast ? "none" : "1")};
`;

export const StepContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Circle = styled.div<{ $isCompleted?: boolean; $isActive?: boolean }>`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: 600;
  transition: all 0.3s ease;

  ${props =>
    props.$isCompleted || props.$isActive
      ? `
    background-color: #2563eb;
    color: #ffffff;
    ${props.$isActive ? "box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3);" : ""}
  `
      : `
    background-color: #f3f4f6;
    color: #6b7280;
  `}
`;

export const Label = styled.span<{ $isCompleted?: boolean; $isActive?: boolean }>`
  margin-top: 0.5rem;
  font-size: 0.75rem;
  font-weight: 500;
  transition: color 0.3s ease;

  ${props => {
    if (props.$isActive) return "color: #2563eb;";
    if (props.$isCompleted) return "color: #111827;";
    return "color: #6b7280;";
  }}
`;

export const Line = styled.div<{ $isCompleted?: boolean }>`
  flex: 1;
  height: 0.125rem;
  margin: 0 0.75rem;
  margin-top: -1.25rem;
  transition: background-color 0.3s ease;
  background-color: ${props => (props.$isCompleted ? "#2563eb" : "#e5e7eb")};
`;
