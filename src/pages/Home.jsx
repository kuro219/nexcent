import React from 'react'
import Header from '../components/layout/Header';
import Herocomponent from '../components/homecomponent/Herocomponent';
import PromotionComponenet from '../components/homecomponent/PromotionComponenet';
import Managecomponent from '../components/homecomponent/Managecomponent';
const Home = () => {
  return (
    <><Header/>
    <Herocomponent/>
    <PromotionComponenet/>
    <Managecomponent/>

    </>
  )
}

export default Home;