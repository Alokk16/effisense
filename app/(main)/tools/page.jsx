import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoanCalculator } from "@/components/tools/loan-calculator";
import { CompoundInterestCalculator } from "@/components/tools/compound-interest-calculator";
import { RetirementCalculator } from "@/components/tools/retirement-calculator";

export default function ToolsPage() {
  return (
    <div className="container mx-auto py-10">
      {/* 1. Added "text-center" */}
      <h1 className="text-3xl font-bold mb-6 text-center">Financial Tools</h1>
      
      <Tabs defaultValue="loan" className="w-full max-w-md mx-auto">
        {/* 2. Removed "md:w-[400px]" to make it fill the container */}
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="loan">Loan Calculator</TabsTrigger>
          <TabsTrigger value="compound">Compound Interest</TabsTrigger>
          <TabsTrigger value="retirement">Retirement</TabsTrigger>
        </TabsList>
        
        <TabsContent value="loan" className="pt-6">
          <LoanCalculator />
        </TabsContent>
        <TabsContent value="compound" className="pt-6">
          <CompoundInterestCalculator />
        </TabsContent>
        <TabsContent value="retirement" className="pt-6">
          <RetirementCalculator />
        </TabsContent>
      </Tabs>
    </div>
  );
}