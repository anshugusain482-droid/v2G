import { useRef } from 'react';
import { HeroSection } from './HeroSection';
import { EarningsCalculator } from './EarningsCalculator';
import { V2GAvailability } from './V2GAvailability';
import { DemandPricing } from './DemandPricing';
import { EnergyBuyers } from './EnergyBuyers';
import { WhatIsV2G } from './WhatIsV2G';
import { FinalCTA } from './FinalCTA';

export function Home() {
  const calculatorRef = useRef<HTMLDivElement>(null);

  const scrollToCalculator = () => {
    const calculatorElement = document.getElementById('calculator');
    if (calculatorElement) {
      calculatorElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <HeroSection onCalculateClick={scrollToCalculator} />
      <div ref={calculatorRef}>
        <EarningsCalculator />
      </div>
      <div id="availability">
        <V2GAvailability />
      </div>
      <DemandPricing />
      <EnergyBuyers />
      <div id="about">
        <WhatIsV2G />
      </div>
      <FinalCTA onCalculateClick={scrollToCalculator} />
    </>
  );
}
