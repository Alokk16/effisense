"use client";

import { useState, useEffect } from "react"; // <-- 1. Import useEffect
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider"; 

export function LoanCalculator() {
  const [amount, setAmount] = useState(100000);
  const [interest, setInterest] = useState(5);
  const [term, setTerm] = useState(30);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  // Calculate the monthly payment
  const calculatePayment = () => {
    const principal = parseFloat(amount);
    const monthlyInterest = parseFloat(interest) / 100 / 12;
    const numberOfPayments = parseFloat(term) * 12;

    if (principal > 0 && monthlyInterest > 0 && numberOfPayments > 0) {
      const pmt =
        (principal * monthlyInterest * Math.pow(1 + monthlyInterest, numberOfPayments)) /
        (Math.pow(1 + monthlyInterest, numberOfPayments) - 1);
      
      setMonthlyPayment(pmt.toFixed(2));
    } else {
      // Handle edge case where interest is 0
      if (principal > 0 && numberOfPayments > 0) {
        setMonthlyPayment((principal / numberOfPayments).toFixed(2));
      } else {
        setMonthlyPayment(0);
      }
    }
  };

  // 2. Use useEffect (not useState) to re-calculate when values change
  useEffect(() => {
    calculatePayment();
  }, [amount, interest, term]);

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Monthly Loan Payment Calculator</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Loan Amount */}
          <div className="space-y-2">
            <Label>Loan Amount: ${amount.toLocaleString()}</Label>
            <div className="flex items-center gap-2">
              <span>$1,000</span>
              <Slider
                value={[amount]}
                onValueChange={(val) => setAmount(val[0])}
                min={1000}
                max={1000000}
                step={1000}
              />
              <span>$1,000,000</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div className="space-y-2">
            <Label>Interest Rate: {interest}%</Label>
            <div className="flex items-center gap-2">
              <span>0%</span>
              <Slider
                value={[interest]}
                onValueChange={(val) => setInterest(val[0])} // <-- 3. Ensured this is onValueChange
                min={0}
                max={25}
                step={0.1}
              />
              <span>25%</span>
            </div>
          </div>

          {/* Loan Term */}
          <div className="space-y-2">
            <Label>Loan Term: {term} Years</Label>
            <div className="flex items-center gap-2">
              <span>1 Year</span>
              <Slider
                value={[term]}
                onValueChange={(val) => setTerm(val[0])}
                min={1}
                max={40}
                step={1}
              />
              <span>40 Years</span>
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="mt-8 text-center">
          <Label className="text-lg">Your Estimated Monthly Payment:</Label>
          <p className="text-4xl font-bold text-blue-600">${monthlyPayment}</p>
        </div>
      </CardContent>
    </Card>
  );
}