import React from 'react'
import Section5 from '../Components/intern/Section5'
import section5 from "../Json/course/section5.json"
import Section2 from '../Components/intern/Section2'
import section2 from "../Json/course/section2.json"
import Section1 from '../Components/intern/Section1'
import section1 from "../Json/course/section1.json"
import Section4 from '../Components/intern/Section4'
import Section3 from '../Components/intern/Section3'
import section3 from "../Json/course/section3.json"
import Section6 from '../Components/intern/Section6'
import Faq from "../Components/Faq"

const FullStack = () => {
  return (
    <div>
        <Section1 section1Data={section1.fullstack}/>
        <Section2 featuresData={section2.fullstack}/>
        <Section3 data={section3.fullstack}/>
        {/* <Section4/> */}
        <Section5 modulesData={section5.fullstack}/>
        <Section6 color={section2.fullstack}/>
        <Faq/>
    </div>
  )
}

export default FullStack