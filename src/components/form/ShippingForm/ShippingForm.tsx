import { Package } from "lucide-react";
import { StepIndicator } from "../../StepIndicator";
import { FormHeader, FormHeaderSubtitle, FormHeaderTitle, ShippingFormContainer } from "./ShippingFrom.styles";
import { Form, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod/v3";
import { useState } from "react";
import { OriginStep } from "../OriginStep";
import { DestinationStep } from "../DestinationStep";
import { PackageStep } from "../PackageStep";

export const ShippingForm = () => {
    const STEPS = ["Origin", "Destination", "Package"];
    const [currentStep, setCurrentStep] = useState(1);
    const QuoteSchema = z.object({
        originCountryName: z.string().nonempty("Origin country is required"),
        originCityName: z.string().nonempty("Origin city is required"),
        destinationCountryName: z.string().nonempty("Destination country is required"),
        destinationCityName: z.string().nonempty("Destination city is required"),
        weight: z.number(),
        dimensions: z.object({
            length: z.number(),
            width: z.number(),
            height: z.number(),
        }),
    });

    type Quote = z.infer<typeof QuoteSchema>;


    const form = useForm<Quote>({
        resolver: zodResolver(QuoteSchema),
        values: {
            originCountryName: "",
            originCityName: "",
            destinationCountryName: "",
            destinationCityName: "",
            weight: 0,
            dimensions: {
                length: 0,
                width: 0,
                height: 0,
            },
        },
    });

    const onSubmit = (data: Quote) => {
        console.log(data);
    };

    return (
        <Form {...form}>
            <form
                onSubmit={(e) => {
                    e.stopPropagation();
                    form.handleSubmit(onSubmit)(e);
                }}
            >
                <ShippingFormContainer>
                    <FormHeader>
                        <Package style={{ backgroundColor: "var(--accent-foreground)" }} />
                        <div>
                            <FormHeaderTitle>Quick Quote</FormHeaderTitle>
                            <FormHeaderSubtitle>Get instant shipping rates</FormHeaderSubtitle>
                        </div>
                    </FormHeader>
                    <StepIndicator currentStep={currentStep} steps={STEPS} />
                    {currentStep === 1 && <OriginStep />}
                    {currentStep === 2 && <DestinationStep />}
                    {currentStep === 3 && <PackageStep />}
                </ShippingFormContainer>
            </form>
        </Form>
    )
}