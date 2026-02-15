import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { 
  Container, 
  ContentWrapper, 
  Title, 
  SubTitle, 
  HomeLink 
} from "./NotFound.styles";

const NotFound = () => {
    const location = useLocation();

    useEffect(() => {
        console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    }, [location.pathname]);

    return (
        <Container>
            <ContentWrapper>
                <Title>404</Title>
                <SubTitle>Oops! Page not found</SubTitle>
                <HomeLink href="/">
                    Return to Home
                </HomeLink>
            </ContentWrapper>
        </Container>
    );
};

export default NotFound;
