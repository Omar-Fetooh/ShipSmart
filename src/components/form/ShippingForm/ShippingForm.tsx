import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, ChevronRight, Package, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import styled from "styled-components";
import { z } from "zod";
import { useQuote } from "../../../contexts/QuoteContext";
import { StepIndicator } from "../../StepIndicator";
import { DestinationStep } from "../DestinationStep";
import { OriginStep } from "../OriginStep";
import { PackageStep } from "../PackageStep";
import {
    FormHeader,
    FormHeaderSubtitle,
    FormHeaderTitle,
    ShippingFormContainer
} from "./ShippingFrom.styles";

const ButtonGroup = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;
    margin-top: 2rem;
    gap: 1rem;
`;

const BaseButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    border: none;
`;

const PrimaryButton = styled(BaseButton)`
    background-color: #2563eb;
    color: white;
    &:hover { background-color: #1d4ed8; }
    &:disabled { background-color: #93c5fd; cursor: not-allowed; }
`;

const SecondaryButton = styled(BaseButton)`
    background-color: white;
    color: #374151;
    border: 1px solid #d1d5db;
    &:hover { background-color: #f3f4f6; }
    &:disabled { opacity: 0.5; cursor: not-allowed; }
`;

const SuccessButton = styled(BaseButton)`
    background-color: #10b981;
    color: white;
    &:hover { background-color: #059669; }
    &:disabled { background-color: #a7f3d0; cursor: not-allowed; }
`;

const QuoteSchema = z.object({
    originCountryName: z.string().min(1, "Origin country is required"),
    originCityName: z.string().min(1, "Origin city is required"),
    destinationCountryName: z.string().min(1, "Destination country is required"),
    destinationCityName: z.string().min(1, "Destination city is required"),
    weight: z.number().min(0.1, "Weight must be greater than 0"),
    dimensions: z.object({
        length: z.number().min(1, "Length required"),
        width: z.number().min(1, "Width required"),
        height: z.number().min(1, "Height required"),
    }),
});

export type Quote = z.infer<typeof QuoteSchema>;

export const ShippingForm = ({onSearch}: {onSearch: () => void}) => {
    const STEPS = ["Origin", "Destination", "Package"];
    const [currentStep, setCurrentStep] = useState(1);
    const { setQuoteData } = useQuote()
    const form = useForm<Quote>({
        resolver: zodResolver(QuoteSchema),
        mode: "onSubmit",
        defaultValues: {
            originCountryName: "",
            originCityName: "",
            destinationCountryName: "",
            destinationCityName: "",
            weight: undefined,
            dimensions: { length: undefined, width: undefined, height: undefined },
        },
    });

    const watchedValues = form.watch();

    const {
        originCountryName,
        originCityName,
        destinationCountryName,
        destinationCityName,
        weight,
        dimensions
    } = watchedValues;

    useEffect(() => {
        const timer = setTimeout(() => {
            setQuoteData({
                originCountryName: originCountryName || "",
                originCityName: originCityName || "",
                destinationCountryName: destinationCountryName || "",
                destinationCityName: destinationCityName || "",
                weight: weight || 0,
                dimensions: {
                    length: dimensions?.length || 0,
                    width: dimensions?.width || 0,
                    height: dimensions?.height || 0,
                },
            });
        }, 500);

        return () => clearTimeout(timer);
    }, [
        originCountryName,
        originCityName,
        destinationCountryName,
        destinationCityName,
        weight,
        dimensions?.length,
        dimensions?.width,
        dimensions?.height,
        setQuoteData
    ]);
    const isStepValid = () => {
        if (currentStep === 1) {
            return !!watchedValues.originCountryName && !!watchedValues.originCityName;
        }
        if (currentStep === 2) {
            return !!watchedValues.destinationCountryName && !!watchedValues.destinationCityName;
        }
        if (currentStep === 3) {
            return (watchedValues.weight || 0) > 0 &&
                (watchedValues.dimensions?.length || 0) > 0 &&
                (watchedValues.dimensions?.width || 0) > 0 &&
                (watchedValues.dimensions?.height || 0) > 0;
        }
        return false;
    };

    const onSubmit = (data: Quote) => {
        onSearch();
        console.log("Form Data:", data);
    };

    const nextStep = () => {
        if (currentStep < 3) setCurrentStep(prev => prev + 1);
    };

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(prev => prev - 1);
    };

    return (
        <FormProvider {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
            >
                <ShippingFormContainer>
                    <FormHeader>
                        <div style={{
                            backgroundColor: '#2563eb',
                            color: 'white',
                            padding: '8px',
                            borderRadius: '8px',
                            display: 'flex'
                        }}>
                            <Package size={24} />
                        </div>
                        <div>
                            <FormHeaderTitle>Quick Quote</FormHeaderTitle>
                            <FormHeaderSubtitle>Get instant shipping rates</FormHeaderSubtitle>
                        </div>
                    </FormHeader>

                    <div style={{ width: '100%', marginBottom: '2rem' }}>
                        <StepIndicator currentStep={currentStep} steps={STEPS} />
                    </div>

                    {currentStep === 1 && <OriginStep />}
                    {currentStep === 2 && <DestinationStep />}
                    {currentStep === 3 && <PackageStep />}

                    <ButtonGroup>
                        <SecondaryButton
                            type="button"
                            onClick={prevStep}
                            disabled={currentStep === 1}
                        >
                            <ChevronLeft size={20} /> Back
                        </SecondaryButton>

                        {currentStep < 3 ? (
                            <PrimaryButton
                                type="button"
                                onClick={nextStep}
                                disabled={!isStepValid()}
                            >
                                Next <ChevronRight size={20} />
                            </PrimaryButton>
                        ) : (
                            <SuccessButton type="submit" disabled={!isStepValid()}>
                             <Search/>   Search Rates
                            </SuccessButton>
                        )}
                    </ButtonGroup>
                </ShippingFormContainer>
            </form>
        </FormProvider>
    )
}