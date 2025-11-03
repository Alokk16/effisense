"use client";

import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

export function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(65);
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [interestRate, setInterestRate] = useState(7);
  const [futureValue, setFutureValue] = useState(0);

  // Calculate the future value
  const calculateRetirementSavings = () => {
    const principal = parseFloat(currentSavings);
    const monthlyContributionValue = parseFloat(monthlyContribution);
    const rate = parseFloat(interestRate) / 100 / 12; // Monthly interest rate
    const yearsToGrow = parseInt(retirementAge) - parseInt(currentAge);
    const numberOfPayments = yearsToGrow * 12;

    if (yearsToGrow <= 0) {
      setFutureValue(principal.toFixed(2));
      return;
    }

    // Future value of current savings
    const fvOfPrincipal = principal * Math.pow(1 + rate, numberOfPayments);

    // Future value of monthly contributions (annuity)
    const fvOfContributions =
      monthlyContributionValue *
      ((Math.pow(1 + rate, numberOfPayments) - 1) / rate);

    const total = fvOfPrincipal + fvOfContributions;
    setFutureValue(total.toFixed(2));
  };

  // Re-calculate when any value changes
  useEffect(() => {
    calculateRetirementSavings();
  }, [currentAge, retirementAge, currentSavings, monthlyContribution, interestRate]);

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Retirement Savings Calculator</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Current Age */}
          <div className="space-y-2">
            <Label>Current Age: {currentAge}</Label>
            <Slider
              value={[currentAge]}
              onValueChange={(val) => setCurrentAge(val[0])}
              min={18}
              max={80}
              step={1}
            />
          </div>

          {/* Retirement Age */}
          <div className="space-y-2">
            <Label>Retirement Age: {retirementAge}</Label>
            <Slider
              value={[retirementAge]}
              onValueChange={(val) => setRetirementAge(val[0])}
              min={currentAge + 1} // Can't retire before current age
              max={80}
              step={1}
            />
          </div>

          {/* Current Savings */}
          <div className="space-y-2">
            <Label>Current Savings: ${currentSavings.toLocaleString()}</Label>
            <Slider
              value={[currentSavings]}
              onValueChange={(val) => setCurrentSavings(val[0])}
              min={0}
              max={1000000}
              step={1000}
            />
          </div>

          {/* Monthly Contribution */}
          <div className="space-y-2">
            <Label>Monthly Contribution: ${monthlyContribution.toLocaleString()}</Label>
            <Slider
              value={[monthlyContribution]}
              onValueChange={(val) => setMonthlyContribution(val[0])}
              min={0}
              max={5000}
              step={50}
            />
          </div>

          {/* Interest Rate */}
          <div className="space-y-2">
            <Label>Est. Annual Interest Rate: {interestRate}%</Label>
            <Slider
              value={[interestRate]}
              onValueChange={(val) => setInterestRate(val[0])}
              min={0}
              max={20}
              step={0.5}
            />
          </div>
        </div>

        {/* Result */}
        <div className="mt-8 text-center">
          <Label className="text-lg">Estimated Savings at Retirement:</Label>
          <p className="text-4xl font-bold text-blue-600">${parseFloat(futureValue).toLocaleString()}</p>
        </div>
      </CardContent>
    </Card>
  );
}