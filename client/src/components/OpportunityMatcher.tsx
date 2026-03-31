import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Clock, Building } from "lucide-react";
import { siteContent } from "@/lib/content";
import { SectionHeader } from "./SectionHeader";

const SPRING = { type: "spring" as const, stiffness: 90, damping: 20, mass: 0.8 };
const CARD_SPRING = { type: "spring" as const, stiffness: 100, damping: 18, mass: 0.7 };

const resultsContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const resultCardVariants = {
  hidden: { opacity: 0, x: -24, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: CARD_SPRING,
  },
};

export function OpportunityMatcher() {
  const { opportunityMatcher } = siteContent;
  const [interest, setInterest] = useState("");
  const [availability, setAvailability] = useState("");
  const [location, setLocation] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleSearch = () => {
    if (!interest || !availability || !location) return;

    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowResults(true);
    }, 800);
  };

  const canSearch = interest && availability && location;

  return (
    <section
      id="matcher"
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8"
      data-testid="matcher-section"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          title={opportunityMatcher.title}
          subtitle={opportunityMatcher.subtitle}
        />

        <Card className="mb-8">
          <CardContent className="p-6 md:p-8">
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Interest Area
                </label>
                <Select value={interest} onValueChange={setInterest}>
                  <SelectTrigger data-testid="select-interest">
                    <SelectValue placeholder="Select interest" />
                  </SelectTrigger>
                  <SelectContent>
                    {opportunityMatcher.interests.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Availability
                </label>
                <Select value={availability} onValueChange={setAvailability}>
                  <SelectTrigger data-testid="select-availability">
                    <SelectValue placeholder="Select availability" />
                  </SelectTrigger>
                  <SelectContent>
                    {opportunityMatcher.availability.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Location
                </label>
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger data-testid="select-location">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    {opportunityMatcher.locations.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={handleSearch}
                disabled={!canSearch || isSearching}
                className="min-w-[180px]"
                data-testid="button-find-opportunities"
              >
                {isSearching ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Searching...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Search className="w-4 h-4" />
                    Find Opportunities
                  </span>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        <AnimatePresence mode="wait">
          {showResults && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -16 }}
              transition={shouldReduceMotion ? { duration: 0.01 } : SPRING}
            >
              <div className="text-center mb-6" data-testid="matcher-results">
                <h3
                  className="text-xl font-semibold text-foreground mb-2"
                  data-testid="matcher-results-title"
                >
                  Matched Opportunities
                </h3>
                <p
                  className="text-sm text-muted-foreground"
                  data-testid="matcher-results-disclaimer"
                >
                  {opportunityMatcher.disclaimer}
                </p>
              </div>

              <motion.div
                className="grid gap-4"
                variants={shouldReduceMotion ? undefined : resultsContainerVariants}
                initial={shouldReduceMotion ? undefined : "hidden"}
                animate={shouldReduceMotion ? undefined : "visible"}
              >
                {opportunityMatcher.results.map((result, index) => (
                  <motion.div
                    key={result.title}
                    variants={shouldReduceMotion ? undefined : resultCardVariants}
                    whileHover={
                      !shouldReduceMotion
                        ? {
                            y: -3,
                            scale: 1.01,
                            boxShadow: "0 12px 32px -8px rgba(0,0,0,0.1)",
                            transition: { type: "spring", stiffness: 300, damping: 22 },
                          }
                        : undefined
                    }
                  >
                    <Card className="hover-elevate" data-testid={`matcher-result-card-${index}`}>
                      <CardContent className="p-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4
                                className="font-semibold text-foreground"
                                data-testid={`matcher-result-title-${index}`}
                              >
                                {result.title}
                              </h4>
                              <Badge
                                variant="secondary"
                                className="bg-primary/10 text-primary border-0"
                                data-testid={`matcher-result-match-${index}`}
                              >
                                {result.match}% Match
                              </Badge>
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Building className="w-4 h-4" />
                                {result.company}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {result.duration}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {result.location}
                              </span>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" data-testid={`button-apply-${index}`}>
                            Apply Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
