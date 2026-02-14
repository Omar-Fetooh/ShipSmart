import { 
  Header, 
  Container, 
  IconContainer, 
  PackageIcon,
  Content, 
  Title, 
  Subtitle 
} from "./siteBar.styles";

const SiteBar = () => {
  return (
    <Header>
      <Container>
        <IconContainer>
          <PackageIcon />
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