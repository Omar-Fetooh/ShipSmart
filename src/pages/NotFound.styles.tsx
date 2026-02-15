import styled from "styled-components";

export const Title = styled.h1`
  margin-bottom: 2rem;
  font-size: 80px; 
  font-weight: bold;
  font-family: 'Poppins', sans-serif;
  color: #DC2626; 
`;

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f3f4f6; 
  width: 100vw;
`;

export const ContentWrapper = styled.div`
  text-align: center;
  margin-bottom: 7rem;
`;

export const SubTitle = styled.p`
  margin-bottom: 4rem;
  font-size: 1.5rem; 
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  color: #374151; 
`;

export const HomeLink = styled.a`
  font-size: 1rem;
  color: #2563eb; 
  text-decoration: none;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  
  &:hover {
    text-decoration: underline;
    color: #1d4ed8; 
  }
`;
