"use client";

import * as React from "react";
import { ChevronRight, ChevronLast } from "lucide-react";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageTextHeading from "../website/page-text-heading";
import { Dealers } from "@/lib/db/schema";

const ITEMS_PER_PAGE = 8;

interface DealerLocationsProps {
  dealers: Dealers[];
}

export default function DealerLocations({ dealers }: DealerLocationsProps) {



  const [sortedDealers, setSortedDealers] = React.useState<Dealers[]>(dealers);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [selectedDealer, setSelectedDealer] = React.useState<Dealers | null>(dealers[0]);
  const [sortBy, setSortBy] = React.useState<string>("name");

  const totalPages = Math.ceil(sortedDealers.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  // Updated sort function
  const handleSort = (value: string) => {
    setSortBy(value);
    const sorted = [...sortedDealers].sort((a, b) => {
      if (value === "name") {
        return a.name.localeCompare(b.name);
      }
      return a.address.localeCompare(b.address);
    });
    setSortedDealers(sorted);
  };

  // Reset function
  const handleReset = () => {
    setSortBy("name");
    setSortedDealers([...dealers]);
    setCurrentPage(1);
  };

  const currentDealers = sortedDealers.slice(startIndex, endIndex);

  return (
    <section id="dealerlocator">
      <div className="container  mx-auto px-4  mb-12">
        <PageTextHeading
          title="Find Our Nearest Dealers"
          description="Find our nearest dealer locations and get in touch with them for any queries"
          className="text-center"
        />

        <div className="p-2 md:p-4   rounded-md bg-gradient-to-r from-pink-100 to-purple-100 border border-primary/10 hover:border-pink-200 group transition-all duration-300 ">
          <div className="flex items-center justify-between md:justify-start gap-4 ">
            <Select
              value={sortBy}
              onValueChange={handleSort}>
              <SelectTrigger className="w-[180px] text-sm">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className=" text-sm">
                <SelectItem value="name">Sort by Name</SelectItem>
                <SelectItem value="address">Sort by Address</SelectItem>
              </SelectContent>
            </Select>
            <Button
              className="text-sm "
              variant="outline"
              onClick={handleReset}>
              Reset
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-[1fr_2fr] mt-4">
            <div className="space-y-4">
              <div className="grid gap-2 ">
                {currentDealers.map((dealer) => (
                  <Button
                    key={dealer.id}
                    variant={selectedDealer?.id === dealer.id ? "gradient" : "outline"}
                    className="w-full justify-start "
                    onClick={() => setSelectedDealer(dealer)}>
                    <div className="flex flex-col items-start">
                      <div className="font-semibold opacity-90">{dealer.name}</div>
                      <div className="text-xs opacity-60">{dealer.address}</div>
                    </div>
                  </Button>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Page {currentPage} of {totalPages}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}>
                    <ChevronRight className="h-4 w-4 rotate-180" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}>
                    <ChevronLast className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="rounded-lg">
              {selectedDealer && (
                <Tabs
                  defaultValue="map"
                  className="w-full">
                  <TabsContent
                    value="map"
                    className="m-0">
                    <iframe
                      src={`${selectedDealer.map_url}&maptype=roadmap`} 
                      width="100%"
                      //   height="450"
                      className=" h-[300px] md:h-[450px]"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`${selectedDealer.name} location map`}
                    />
                  </TabsContent>
                </Tabs>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
