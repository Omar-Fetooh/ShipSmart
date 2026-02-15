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

export const OriginStep = () => {
    const { register, formState: { errors } } = useFormContext();

    return (
        <OriginStepContainer>
            <StepHeader>
                <MapPin size={24} />
                <h3 style={{ margin: 0, fontWeight: 600 }}>Origin Location</h3>
            </StepHeader>

            <FieldWrapper>
                <Label htmlFor="originCountryName">Country</Label>
                <StyledSelect 
                    id="originCountryName"
                    $error={!!errors.originCountryName}
                    {...register("originCountryName")}
                >
                    <option value="">Select country</option>
                    {countries.map((country) => (
                        <option key={country.code} value={country.name}>
                            {country.name}
                        </option>
                    ))}
                </StyledSelect>
                {errors.originCountryName && (
                    <ErrorText>{String(errors.originCountryName.message)}</ErrorText>
                )}
            </FieldWrapper>

            <FieldWrapper>
                <Label htmlFor="originCityName">City</Label>
                <StyledInput
                    id="originCityName"
                    placeholder="e.g. New York"
                    $error={!!errors.originCityName}
                    {...register("originCityName")}
                />
                {errors.originCityName && (
                    <ErrorText>{String(errors.originCityName.message)}</ErrorText>
                )}
            </FieldWrapper>
        </OriginStepContainer>
    );
};