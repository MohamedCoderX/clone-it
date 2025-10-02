import React from 'react'
import Home from '../Components/Home'
import CompaniesSection from '../Components/CompaniesSection'
import LearningPath from '../Components/LearningPath'
import Certification from '../Components/Certification'
import SkillRefillStats from '../Components/SkillRefillStats'
import Faq from '../Components/Faq'
import Section4 from '../Components/intern/Section4'



const HomePage = () => {
  return (
    <div>
        <Home/>
        <div className='h-60 border max-w-5xl mx-auto'>

        </div>
        <LearningPath/>
        <Section4/>
    <CompaniesSection/>
    <Certification/>
    <SkillRefillStats/>
     <Faq/>

    </div>
  )
}

export default HomePage