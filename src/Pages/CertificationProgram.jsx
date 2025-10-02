import React from 'react'
import Head from '../Components/Course/Head'
import Page2 from '../Components/Course/Page2'
import Internship from '../Components/Course/Internship'
import Certification from '../Components/Certification'
import CompaniesSection from '../Components/CompaniesSection'
import Career from '../Components/Course/Career'
import Call from '../Components/Course/Call'
import headData from "../Json/head.json"
import course from "../Json/courses.json"
import career from "../Json/career.json"
import Complete from '../Components/Course/Complete'
import courses from '../Json/courses.json'
import features from '../Json/features.json'
const CertificationProgram = () => {
  return (
    <div>
        <Head headData={headData.upskill}/>
        <Page2 coursesData={courses.upskill} />
        <CompaniesSection/>
        <Internship featuresData={features.upskill}/>
        <Certification/>
        <Career career={career.online}/>

        <Call color={"#CC001F"}/>
        <Complete roless={career.online}/>
    </div>

  )
}

export default CertificationProgram