import SiteBar from "../components/siteBar"
import { StyledIndexDiv, StyledIndexH1 } from "./index.styles"

const Index=()=>{
    return(
        <StyledIndexDiv>
            <SiteBar />
            <StyledIndexH1>Interactive Shipping Calculator</StyledIndexH1>
        </StyledIndexDiv>
    )
}

export default Index