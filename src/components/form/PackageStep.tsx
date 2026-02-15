import { Package } from "lucide-react";
import { useFormContext } from "react-hook-form";
import {
    ErrorText,
    FieldWrapper,
    Label,
    OriginStepContainer,
    StepHeader,
    StyledInput
} from "./OriginStep.styles";

export const PackageStep = () => {
    const { register, formState: { errors } } = useFormContext();

    return (
        <OriginStepContainer>
            <StepHeader>
                <Package size={24} />
                <h3 style={{ margin: 0, fontWeight: 600 }}>Package Details</h3>
            </StepHeader>

            <FieldWrapper>
                <Label htmlFor="weight">Weight (kg)*</Label>
                <StyledInput
                    id="weight"
                    placeholder="e.g. 10"
                    $error={!!errors.weight}
                    {...register("weight")}
                    type="number"
                    min={0.1}
                    step={0.1}
                />
                {errors.weight && (
                    <ErrorText>{String(errors.weight.message)}</ErrorText>
                )}
            </FieldWrapper>


            <div style={{ display: 'flex', flexDirection: 'row', gap: '0.5rem' }}>
                <Label htmlFor="length">Dimensions (optional, cm)</Label>
                <FieldWrapper>
                    <StyledInput
                        id="length"
                        placeholder="e.g. 10"
                        $error={!!errors.length}
                        {...register("length")}
                        type="number"
                        min={0.1}
                        step={0.1}
                    />
                    {errors.length && (
                        <ErrorText>{String(errors.length.message)}</ErrorText>
                    )}
                </FieldWrapper>

                <FieldWrapper>
                    <StyledInput
                        id="width"
                        placeholder="e.g. 10"
                        $error={!!errors.width}
                        {...register("width")}
                        type="number"
                        min={0.1}
                        step={0.1}
                    />
                    {errors.width && (
                        <ErrorText>{String(errors.width.message)}</ErrorText>
                    )}
                </FieldWrapper>

                <FieldWrapper>
                    <StyledInput
                        id="height"
                        placeholder="e.g. 10"
                        $error={!!errors.height}
                        {...register("height")}
                        type="number"
                        min={0.1}
                        step={0.1}
                    />
                    {errors.height && (
                        <ErrorText>{String(errors.height.message)}</ErrorText>
                    )}
                </FieldWrapper>
            </div>

        </OriginStepContainer>
    );
};  