"use client";
import GroupsView from "@/components/GroupView";
import ProductCard from "@/components/ProductCard";
import SearchInput from "@/components/SearchInput";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { sortGroupsByMinPrice, sortProductsByPrice } from "@/lib/sort";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [limit, setLimit] = useState(1);
  const [runId, setRunId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("products")

  const { data: result, isLoading } = useQuery({
    queryKey: ["results", runId],
    queryFn: async () => {
      const response = await fetch(`/api/results/${runId}`);
      return response.json();
    },
    enabled: !!runId,

    refetchInterval: (query) => {
      // stop polling when completed or failed
      const data = query.state.data;
      if (data?.status === "completed" || data?.status === "failed") {
        return false;
      }
      return 2000;
    },
  });

  const handleRun = async () => {
    if (!input.trim()) {
      alert("Please enter a search query");
      return;
    }

    try {
      const res = await fetch("/api/run-agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: input, limit }),
      });

      const data = await res.json();
      setRunId(data.runId);
      setInput("");
      setLimit(1);
    } catch (error) {
      console.error("Error running agents:", error);
      alert("Failed to run agents. Please try again.");
    }
  };

  const state = result?.state || null;

  console.log(state);

  const sortedProducts = sortProductsByPrice(state?.products|| [])
  const sortedGroups = sortGroupsByMinPrice(state?.groups || [])
  


  return (
    <main className="min-h-screen bg-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center b-8 pb-4">
          <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Search Product Agents</h1>
          <p className="text-gray-600 mt-1">
            Multi-agent system with intelligent routing
          </p>
          </div>

        </div>

        {/* Input Form */}
        <SearchInput
          input={input}
          limit={limit}
          onInputChange={setInput}
          onLimitChange={setLimit}
          onRun={handleRun}
          isLoading={isLoading}
        />

        {
      
          <div className="container mx-auto px-4 py-8 w-full">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full  grid-cols-2" >
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="groups">Groups</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((product, idx) => (
                <ProductCard key={idx} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="groups" className="mt-6">
            <GroupsView groups={sortedGroups} />
          </TabsContent>
        </Tabs>
          </div>
        }

       
      </div>
    </main>
  );
}