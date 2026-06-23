import React from 'react'
import FleetShowcase from '../components/FleetShowcase'
import TourExperiences from '../components/TourExperiences'
import SafetyStandards from '../components/SafetyStandards'
import CustomCharterForm from '../components/CustomCharterForm'
import FAQSection from '../components/FAQSection'
import ServicesHero from '../components/serviceshero'
import ServicesGrid from '../components/servicesgrid'
import DestinationBanner from '../components/DestinationBanner'

export default function page() {
  return (
    <div>
        <ServicesHero/>
        <FleetShowcase/>
        <ServicesGrid/>
        {/* <TourExperiences/> */}
        <SafetyStandards/>
        <CustomCharterForm/>
        <FAQSection/>
        <DestinationBanner/>

    </div>
  )
}
