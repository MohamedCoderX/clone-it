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
import features from "../Json/features.json"
import Complete from '../Components/Course/Complete'
const CoursePage = () => {
  return (
    <div>
        <Head headData={headData.inten}/>
        <Page2 coursesData={course.intern}/>
        <CompaniesSection/>
        <Internship featuresData={features.intern}/>
        <Certification/>
        <Career career={career.intern}/>
        <Call color={"#000553"}/>
        <Complete roless={career.intern}/>
    </div>

  )
}

export default CoursePage