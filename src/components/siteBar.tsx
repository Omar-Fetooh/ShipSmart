import { 
  Header, 
  Container, 
  IconContainer, 
  Content, 
  Title, 
  Subtitle 
} from "./siteBar.styles";
import { Package } from "lucide-react";

const SiteBar = () => {
  return (
    <Header>
      <Container>
        <IconContainer>
          <Package size={40} />
        </IconContainer>
        <Content>
          <Title>ShipQuote</Title>
          <Subtitle>Compare courier rates instantly</Subtitle>
        </Content>
      </Container>
    </Header>
  );
};

export default SiteBar;