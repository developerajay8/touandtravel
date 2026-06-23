import React from 'react'
import AboutHero from '../components/abouthero'
import CoreValues from '../components/corevalues'
import StatsHistory from '../components/statshistory'
import TeamCurators from '../components/teamcurotors'
import DestinationBanner from '../components/DestinationBanner'
import ProcessWorkflow from '../components/processworkflow'

export default function page() {
  return (
    <div>
        <AboutHero/>
        <CoreValues/>
        {/* <StatsHistory/> */}
        <ProcessWorkflow/>
        <TeamCurators/>
        <DestinationBanner/>
    </div>
  )
}
