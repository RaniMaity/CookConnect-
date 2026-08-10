import AiFeatures from '@/components/Home/AiFeatures'
import CommunitySection from '@/components/Home/CommunitySection'
import FeatureCards from '@/components/Home/FeatureCards'
import Footer from '@/components/Home/Footer'
import Hero from '@/components/Home/Hero'
import Navbar from '@/components/Home/Navbar'

import TrendingSection from '@/components/Home/TrendingSection'


import React from 'react'

const Home = () => {
  return (
    <>
    <Navbar/>
    <Hero/>
    <FeatureCards/>
    <TrendingSection/>
    <AiFeatures/>
    <CommunitySection/>
    <Footer/>
    </>
  )
}

export default Home