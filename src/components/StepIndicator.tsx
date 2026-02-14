import { Check } from "lucide-react";
import {
  IndicatorContainer,
  StepWrapper,
  StepContent,
  Circle,
  Label,
  Line,
} from "./StepIndicator.styles";

interface StepIndicatorProps {
  currentStep: number;
  steps: string[];
}

export function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <IndicatorContainer>
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const isCompleted = currentStep > stepNum;
        const isActive = currentStep === stepNum;
        const isLast = i === steps.length - 1;

        return (
          <StepWrapper key={label} $isLast={isLast}>
            <StepContent>
              <Circle $isCompleted={isCompleted} $isActive={isActive}>
                {isCompleted ? <Check size={20} /> : stepNum}
              </Circle>
              <Label $isCompleted={isCompleted} $isActive={isActive}>
                {label}
              </Label>
            </StepContent>
            {!isLast && <Line $isCompleted={isCompleted} />}
          </StepWrapper>
        );
      })}
    </IndicatorContainer>
  );
}
