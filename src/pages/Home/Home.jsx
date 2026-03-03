import React from 'react'
import Hero from './Sections/Hero'
import { FlashSales } from './Sections/FlashSales'
import { Browse } from './Sections/Browse'
import { BestSelling } from './Sections/BestSelling'
import { Speaker } from './Sections/Speaker'
import { Explore } from './Sections/Explore'
import { Arrival } from './Sections/Arrival'
import { Services } from './Sections/Services'
import HeroCard from '../../components/HeroCard'
import { Footer } from '../../components/Footer'

const Home = () => {
    return (
        <>
            <div className='flex flex-col sm:gap-[4rem]'>
                <Hero HeroCard={<HeroCard />} />
                <FlashSales />
                <Browse />
                <BestSelling />
                <Speaker />
                <Explore />
                <Arrival />
                <Services />
            </div>
        </>
    )
}

export default Home