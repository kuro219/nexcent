import React from 'react'
import Signupcomponent from '../layout/Signupcomponent'
import heroimage from '../../assets/Illustration.png'

const Herocomponent = () => {
  return (
  <section className="bg-[rgb(245,247,250)]">
<div className='flex lg:flex-row items-center justify-evenly max-lg: flex-col py-5 max-lg:px-5 gap-y-10 '>
<div>

<h1 className=' text-5xl text-[rgb(77,77,77)] font-medium leading-14  '>
  Lessons and Insights <br />
  <span className='text-[rgb(76,175,79)]'>From 8 years.</span>
</h1>
<p className='text-[rgb(77,77,77)] my-6 ' > Where To grow your business as a photographer: site or social media </p>


<Signupcomponent layoutDisplay="inline-block"  text="Register"/>
</div>

 <div>
  <img src={heroimage} alt="hero-image" />
 </div>




</div>




  </section>
  )
}

export default Herocomponent