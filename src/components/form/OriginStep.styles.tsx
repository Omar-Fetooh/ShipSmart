import styled from "styled-components";

export const OriginStepContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  width: 100%;
  padding-top: 0.5rem;
`;

export const StepHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.875rem;
  color: #111827;
  margin-bottom: 0.25rem;

  svg {
    color: #2563eb;
  }
  
  h3 {
    margin: 0;
    font-weight: 700;
    font-size: 1.125rem;
    letter-spacing: -0.01em;
  }
`;

export const FieldWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
`;

export const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  letter-spacing: 0.01em;
`;

const BaseInputStyles = `
  width: 100%;
  padding: 0.875rem 1rem;
  border-radius: 0.75rem;
  font-size: 1rem;
  outline: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  background-color: #ffffff;
  box-sizing: border-box;
`;

export const StyledSelect = styled.select<{ $error?: boolean }>`
  ${BaseInputStyles}
  border: 1px solid ${props => props.$error ? "#ef4444" : "#e5e7eb"};
  color: #111827;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='Length19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1.25rem;
  padding-right: 2.5rem;

  &:focus {
    border-color: ${props => props.$error ? "#ef4444" : "#3b82f6"};
    box-shadow: 0 0 0 4px ${props => props.$error ? "rgba(239, 68, 68, 0.1)" : "rgba(59, 130, 246, 0.1)"};
  }

  &:hover:not(:focus) {
    border-color: #d1d5db;
  }
`;

export const StyledInput = styled.input<{ $error?: boolean }>`
  ${BaseInputStyles}
  border: 1px solid ${props => props.$error ? "#ef4444" : "#e5e7eb"};
  color: #111827;

  &::placeholder {
    color: #9ca3af;
  }

  &:focus {
    border-color: ${props => props.$error ? "#ef4444" : "#3b82f6"};
    box-shadow: 0 0 0 4px ${props => props.$error ? "rgba(239, 68, 68, 0.1)" : "rgba(59, 130, 246, 0.1)"};
  }

  &:hover:not(:focus) {
    border-color: #d1d5db;
  }
`;

export const ErrorText = styled.span`
  font-size: 0.8125rem;
  color: #ef4444;
  margin-top: 0.125rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  
  &::before {
    content: "•";
  }
`;

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
`;

export const DimensionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
`;
