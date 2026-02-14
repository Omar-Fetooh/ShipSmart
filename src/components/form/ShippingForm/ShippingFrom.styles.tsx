import styled from "styled-components";

export const ShippingFormContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 40%;
    height: 100%;
    padding: 2rem;
    margin: 2rem;
    background-color: #ffffff;
    border-radius: 1rem;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
`;


export const FormHeader = styled.div`
    display:flex;
    font-size: 8px;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    width: 100%;
`

export const FormHeaderTitle = styled.h1`
    font-size: 1.5rem;
    font-weight: 600;
    color: #111827;
    margin: 0;
    text-align: left;
`

export const FormHeaderSubtitle = styled.p`
    font-size: 0.875rem;
    color: #6b7280;
    margin: 0;
    text-align: left;
`