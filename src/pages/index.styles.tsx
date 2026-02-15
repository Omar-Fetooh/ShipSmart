import styled from "styled-components";

export const StyledIndexDiv = styled.div`
    text-align: center;
    padding: 50px 5x;
    display: flex;
    flex-direction: column;
    height: 100vh;
    width: 100vw;
`

export const StyledIndexH1 = styled.h1`
    font-size: 50px;
`

export const StyledIndexContainer = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
    gap: 2rem;
    padding: 2rem;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
    }
`

export const MainContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%; 
    margin-bottom: 2rem;

    @media (min-width: 1024px) {
        overflow-x: hidden;
    }
`
