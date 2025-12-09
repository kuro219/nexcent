import React from 'react'
import Icon from '../../assets/Icon.png'
import Icon1 from '../../assets/Icon (1).png'
import Icon2 from '../../assets/Icon (2).png'
import illus from '../../assets/rafiki.png'
import Signupcomponent from '../layout/Signupcomponent'

const Managecomponent = () => {
    const gridcolumns=[

{
    id: 1,
    icon: Icon,
    heading: "Membership Organisation",
    desc:"Our membership management software provides full automation of membership renewals and payments",

    
},
{
    id: 2,
    icon: Icon1,
    heading: ( <>
    National <br />Association</>),
    desc:"Our membership management software provides full automation of membership renewals and payments",

    
},
{
    id: 3,
    icon: Icon2,
    heading:( <>
    National <br />Association</>),
    desc:"Our membership management software provides full automation of membership renewals and payments",

    
},

    ]
  return <>
    <section className='py-10'>
        <div className='text-center text-[rgb(77,77,77)]'>
            <h2 className='text-3xl font-medium'>
                Manage Your Entire Community<br/> In a single system
            </h2>
            <p className='text-[rgb(77,77,77)] m-4'> Who is Nexcent Suitable for </p>

        </div>
        <div className='grid grid-cols-3 max-lg:grid-cols-1 gap-x-10 px-8'>
            {
                gridcolumns.map((gridCols)=>(
                    <div key={gridCols.id}
                    className="flex flex-col items-center text-center max-lg:w-11/12
                    max-lg:max-w-96 mx-auto space-y-4 py-10 bg-white shadow my-4 px-5 rounded" >
<img src={gridCols.icon}alt="Grid" />
<h3 className='text-[rgb(77,77,77)] text-3xl font-bold'>{gridCols.heading}</h3>
<p className='text-[rgb(77,77,77)]' >{gridCols.desc}</p>
                    </div>
                ))
            }



        </div>

    </section>
    <section>

 

<div className='flex lg:flex-row items-center justify-evenly max-lg: flex-col py-5 max-lg:px-5 gap-y-10 '>
    <div>
  <img src={illus} alt="image" />
 </div>
<div>

<h1 className=' text-4xl text-[rgb(77,77,77)] font-medium leading-10  '>
 The unseen of spending three <br />years at Pixelgrade
</h1>
<p className='text-[rgb(77,77,77)] my-6 max-lg:my-4 max-lg:w-[100%]max-lg:justify-center' >Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed <br /> accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed <br />porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam <br /> quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio. </p>


<Signupcomponent layoutDisplay="inline-block"  text="Learn More"/>
</div>

 
</div>


    </section>
  </>
}

export default Managecomponent