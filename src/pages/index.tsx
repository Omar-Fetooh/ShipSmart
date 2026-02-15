import SiteBar from "../components/siteBar"
import { StyledIndexContainer, StyledIndexDiv } from "./index.styles"
import { ShippingForm } from "../components/form/ShippingForm/ShippingForm"
import ShipmentSummary from "../components/ShipmentSummary"

const Index = () => {
    return (
        <StyledIndexDiv>
            <SiteBar />
            <StyledIndexContainer>
                <ShippingForm />
                <ShipmentSummary />
            </StyledIndexContainer>
        </StyledIndexDiv>
    )
}

export default Index