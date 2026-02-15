import { Package } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { Quote } from "./ShippingForm/ShippingForm";
import {
    ErrorText,
    FieldWrapper,
    Label,
    OriginStepContainer,
    StepHeader,
    StyledInput
} from "./OriginStep.styles";

export const PackageStep = () => {
    const { register, formState: { errors } } = useFormContext<Quote>();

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
                    {...register("weight", { valueAsNumber: true })}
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
                        $error={!!(errors.dimensions as any)?.length}
                        {...register("dimensions.length", { valueAsNumber: true })}
                        type="number"
                        min={0.1}
                        step={0.1}
                    />
                    {(errors.dimensions as any)?.length && (
                        <ErrorText>{String((errors.dimensions as any).length.message)}</ErrorText>
                    )}
                </FieldWrapper>

                <FieldWrapper>
                    <StyledInput
                        id="width"
                        placeholder="e.g. 10"
                        $error={!!(errors.dimensions as any)?.width}
                        {...register("dimensions.width", { valueAsNumber: true })}
                        type="number"
                        min={0.1}
                        step={0.1}
                    />
                    {(errors.dimensions as any)?.width && (
                        <ErrorText>{String((errors.dimensions as any).width.message)}</ErrorText>
                    )}
                </FieldWrapper>

                <FieldWrapper>
                    <StyledInput
                        id="height"
                        placeholder="e.g. 10"
                        $error={!!(errors.dimensions as any)?.height}
                        {...register("dimensions.height", { valueAsNumber: true })}
                        type="number"
                        min={0.1}
                        step={0.1}
                    />
                    {(errors.dimensions as any)?.height && (
                        <ErrorText>{String((errors.dimensions as any).height.message)}</ErrorText>
                    )}
                </FieldWrapper>
            </div>

        </OriginStepContainer>
    );
};  