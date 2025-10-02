import React from 'react'
import Head from '../Components/Course/Head'
import headData from "../Json/head.json"
import Page2 from '../Components/Course/Page2'
import course from "../Json/courses.json"
import CompaniesSection from '../Components/CompaniesSection'
import career from '../Json/career.json'
import Career from '../Components/Course/Career'
import Call from '../Components/Course/Call'
import features from '../Json/features.json'
import Complete from '../Components/Course/Complete'
import Internship from '../Components/Course/Internship'
const OnlineComp = () => {
  return (
    <div>
        <Head headData={headData.online}/>
        <Page2 coursesData={course.online}/>
        <CompaniesSection/>
        <Internship featuresData={features.online}/>
        <Career career={career.upskill}/>
              
        <Call color={"#34A853"}/>
        <Complete roless={career.upskill}/>
    </div>
  )
}

export default OnlineComp