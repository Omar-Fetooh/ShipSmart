import SiteBar from "../components/siteBar"
import { StyledIndexDiv } from "./index.styles"
import { ShippingForm } from "../components/form/ShippingForm/ShippingForm"

const Index = () => {
    return (
        <StyledIndexDiv>
            <SiteBar />
            <ShippingForm />
        </StyledIndexDiv>
    )
}

export default Index