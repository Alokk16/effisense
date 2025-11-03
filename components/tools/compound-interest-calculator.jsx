"use client";

import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(10000);
  const [annualContribution, setAnnualContribution] = useState(5000);
  const [interestRate, setInterestRate] = useState(7);
  const [term, setTerm] = useState(20);
  const [futureValue, setFutureValue] = useState(0);

  // Calculate the future value
  const calculateFutureValue = () => {
    let total = parseFloat(principal);
    const rate = parseFloat(interestRate) / 100;
    const contribution = parseFloat(annualContribution);
    const years = parseInt(term);

    for (let i = 0; i < years; i++) {
      // Add contribution at the start of the year
      total += contribution;
      // Calculate interest for the year
      total *= (1 + rate);
    }
    
    setFutureValue(total.toFixed(2));
  };

  // Re-calculate when any value changes
  useEffect(() => {
    calculateFutureValue();
  }, [principal, annualContribution, interestRate, term]);

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Compound Interest Calculator</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Initial Principal */}
          <div className="space-y-2">
            <Label>Initial Amount: ${principal.toLocaleString()}</Label>
            <div className="flex items-center gap-2">
              <span>$0</span>
              <Slider
                value={[principal]}
                onValueChange={(val) => setPrincipal(val[0])}
                min={0}
                max={500000}
                step={1000}
              />
              <span>$500,000</span>
            </div>
          </div>

          {/* Annual Contribution */}
          <div className="space-y-2">
            <Label>Annual Contribution: ${annualContribution.toLocaleString()}</Label>
            <div className="flex items-center gap-2">
              <span>$0</span>
              <Slider
                value={[annualContribution]}
                onValueChange={(val) => setAnnualContribution(val[0])}
                min={0}
                max={100000}
                step={500}
              />
              <span>$100,000</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div className="space-y-2">
            <Label>Est. Annual Interest Rate: {interestRate}%</Label>
            <div className="flex items-center gap-2">
              <span>0%</span>
              <Slider
                value={[interestRate]}
                onValueChange={(val) => setInterestRate(val[0])}
                min={0}
                max={20}
                step={0.5}
              />
              <span>20%</span>
            </div>
          </div>

          {/* Term */}
          <div className="space-y-2">
            <Label>Investment Term: {term} Years</Label>
            <div className="flex items-center gap-2">
              <span>1 Year</span>
              <Slider
                value={[term]}
                onValueChange={(val) => setTerm(val[0])}
                min={1}
                max={50}
                step={1}
              />
              <span>50 Years</span>
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="mt-8 text-center">
          <Label className="text-lg">Estimated Future Value:</Label>
          <p className="text-4xl font-bold text-blue-600">${parseFloat(futureValue).toLocaleString()}</p>
        </div>
      </CardContent>
    </Card>
  );
}