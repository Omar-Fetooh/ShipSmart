import { MapPin } from "lucide-react";
import styled from "styled-components";

const OriginStepContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
`;

export const OriginStep = () => {
    return (
        <OriginStepContainer>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <MapPin />
                <h3>Country Details</h3>
            </div>
        </OriginStepContainer>
    );
};