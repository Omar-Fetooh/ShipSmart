import { MapPin } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { countries } from "../../data/countries";
import {
    OriginStepContainer,
    StepHeader,
    FieldWrapper,
    Label,
    StyledSelect,
    StyledInput,
    ErrorText
} from "./OriginStep.styles";


export const DestinationStep = () => {
    const { register, formState: { errors } } = useFormContext();

    return (
        <OriginStepContainer>
            <StepHeader>
                <MapPin size={24} />
                <h3 style={{ margin: 0, fontWeight: 600 }}>Destination Location</h3>
            </StepHeader>

            <FieldWrapper>
                <Label htmlFor="destinationCountryName">Country</Label>
                <StyledSelect
                    id="destinationCountryName"
                    $error={!!errors.destinationCountryName}
                    {...register("destinationCountryName")}
                >
                    <option value="">Select country</option>
                    {countries.map((country) => (
                        <option key={country.code} value={country.name}>
                            {country.name}
                        </option>
                    ))}
                </StyledSelect>
                {errors.destinationCountryName && (
                    <ErrorText>{String(errors.destinationCountryName.message)}</ErrorText>
                )}
            </FieldWrapper>

            <FieldWrapper>
                <Label htmlFor="destinationCityName">City</Label>
                <StyledInput
                    id="destinationCityName"
                    placeholder="e.g. New York"
                    $error={!!errors.destinationCityName}
                    {...register("destinationCityName")}
                />
                {errors.destinationCityName && (
                    <ErrorText>{String(errors.destinationCityName.message)}</ErrorText>
                )}
            </FieldWrapper>
        </OriginStepContainer>
    );
};