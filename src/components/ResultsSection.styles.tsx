import styled, { keyframes } from "styled-components";

const shimmer = keyframes`
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
`;

export const ResultsContainer = styled.div`
    margin-top: 2rem;
    width: 100%;
    margin: 2rem auto ;
    padding: 0 1rem; 
    display: flex;
    flex-direction: column;
    justify-content: center;
    @media (min-width: 768px) {
        padding: 0 2rem;
        max-width: 1200px;
    }
`;

export const Title = styled.h3`
    font-size: 1.125rem;
    font-weight: 600;
    color: #111827;
    margin-bottom: 1rem;
`;

export const GridContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1rem;

    @media (min-width: 768px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (min-width: 1280px) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
`;

export const SkeletonCardWrapper = styled.div`
    background-color: white;
    border-radius: 1rem;
    border: 1px solid #e5e7eb;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

export const SkeletonBase = styled.div`
    background-color: #f3f4f6;
    border-radius: 0.25rem;
    overflow: hidden;
    position: relative;

    &::after {
        content: "";
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.4) 50%,
            rgba(255, 255, 255, 0) 100%
        );
        transform: translateX(-100%);
        animation: ${shimmer} 1.5s infinite;
    }
`;

export const SkeletonLogo = styled(SkeletonBase)`
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 0.75rem;
`;

export const SkeletonText = styled(SkeletonBase) <{ width?: string; height?: string }>`
    width: ${props => props.width || "100%"};
    height: ${props => props.height || "0.75rem"};
    border-radius: 0.25rem;
`;

export const SkeletonHeader = styled.div`
    display: flex;
    align-items: center;
    gap: 0.75rem;
`;

export const SkeletonContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

export const SkeletonDivider = styled(SkeletonBase)`
    height: 1px;
    width: 100%;
`;

export const SkeletonFooter = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

export const EmptyMessage = styled.div`
    text-align: center;
    padding: 3rem;
    color: #4b5563;
    font-size: 1.125rem;
    background-color: #f9fafb;
    border-radius: 1rem;
    border: 1px dashed #d1d5db;
    width: 100%;
    margin-top: 1rem;
`;
