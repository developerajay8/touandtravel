import React from 'react'
import PackagesHero from '../components/PackagesHero'
import PackagesGrid from '../components/PackagesGrid'
import InclusionsBanner from '../components/InclusionsBanner'
import DestinationBanner from '../components/DestinationBanner'
// import CustomItineraryCTA from '../components/CustomItineraryCTA'

export default function page() {
  return (
    <div className='relative w-full min-h-screen bg-white'>
        <PackagesHero/>
        <PackagesGrid/>
        <InclusionsBanner/>
        {/* <CustomItineraryCTA/> */}
        <DestinationBanner/>

    </div>
  )
}
