import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const ShippingFormContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 600px;
    padding: 2.5rem;
    background-color: #ffffff;
    border-radius: 1.25rem;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
    border: 1px solid rgba(229, 231, 235, 0.5);
    animation: ${fadeIn} 0.5s ease-out;
`;

export const FormHeader = styled.div`
    display: flex;
    align-items: center;
    gap: 1.25rem;
    margin-bottom: 2.5rem;
    width: 100%;
`;

export const IconContainer = styled.div`
    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    color: white;
    padding: 0.75rem;
    border-radius: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
`;

export const FormHeaderTitle = styled.h1`
    font-size: 1.5rem;
    font-weight: 700;
    color: #111827;
    margin: 0;
    letter-spacing: -0.025em;
`;

export const FormHeaderSubtitle = styled.p`
    font-size: 0.9375rem;
    color: #6b7280;
    margin: 0.125rem 0 0 0;
`;

export const ButtonGroup = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;
    margin-top: 2.5rem;
    gap: 1rem;
    padding-top: 1.5rem;
    border-top: 1px solid #f3f4f6;
`;

export const BaseButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.625rem;
    padding: 0.875rem 1.75rem;
    border-radius: 0.75rem;
    font-weight: 600;
    font-size: 0.9375rem;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    border: none;
    outline: none;

    &:active {
        transform: scale(0.98);
    }
`;

export const PrimaryButton = styled(BaseButton)`
    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    color: white;
    box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
    
    &:hover { 
        background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
        box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3);
    }
    
    &:disabled { 
        background: #93c5fd; 
        cursor: not-allowed;
        box-shadow: none;
    }
`;

export const SecondaryButton = styled(BaseButton)`
    background-color: white;
    color: #4b5563;
    border: 1px solid #e5e7eb;
    
    &:hover { 
        background-color: #f9fafb;
        border-color: #d1d5db;
        color: #111827;
    }
    
    &:disabled { 
        opacity: 0.5; 
        cursor: not-allowed; 
    }
`;

export const SuccessButton = styled(BaseButton)`
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    color: white;
    box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.2);
    
    &:hover { 
        background: linear-gradient(135deg, #059669 0%, #047857 100%);
        box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.3);
    }
`;

export const StepIndicatorWrapper = styled.div`
    width: 100%;
    margin-bottom: 2.5rem;
`;