import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'

// Changed extensions to .svg as placeholders were created
import pattern from '../assets/pattern.webp'
import mockup from '../assets/mockup.webp'

import doctor from '../assets/doctor.webp'
import sarah from '../assets/sarah.webp'
import michael from '../assets/michael.webp'
import star from '../assets/star.webp'

import CountUp from '../components/CountUp'
import Button from '../components/Button'

const Home = () => {
    return (
        <div className="flex flex-col">
            <Navbar />

            {/* HERO */}
            <section className="relative bg-primary text-white pt-20 pb-48 md:pb-80 mt-20 overflow-hidden">
                <h1 className="text-2xl md:text-5xl font-bold text-center md:w-4/5 mx-auto px-4">
                    Smart Healthcare Payments, Simplified
                </h1>

                <p className="text-sm md:text-xl text-center font-light mt-4 md:w-3/4 mx-auto px-6">
                    TBHealth Pay helps hospitals accept payments instantly, manage billing,
                    and ensure secure settlements — all in one powerful platform.
                </p>

                <div className="flex justify-center mt-8 relative z-20">
                    <Link to="/register">
                        <Button cta="Start Accepting Payments" />
                    </Link>
                </div>

                <img
                    src={pattern}
                    alt="background pattern"
                    className="absolute bottom-0 w-full opacity-30"
                />
            </section>

            {/* MOCKUP */}
            <div className="relative flex justify-center">
                <img
                    src={mockup}
                    alt="TBHealth Pay Dashboard"
                    className="w-full max-w-6xl -mt-32 md:-mt-52 animate-oscillate"
                />
            </div>

            {/* STATS */}
            <section className="md:w-3/4 mx-auto flex flex-wrap justify-between mt-32 px-4 gap-y-10">
                <Stat title="Hospitals Onboarded" start={0} end={120} />
                <Stat title="Monthly Transactions" start={0} end={50000} />
                <Stat title="Successful Payments" start={10} end={99} suffix="%" />
                <Stat title="Cities Covered" start={0} end={18} />
            </section>

            {/* FEATURES */}
            <section className="mt-20 px-6 text-center">
                <h2 className="text-2xl md:text-5xl font-bold text-primary">
                    Built for Healthcare Payments
                </h2>
                <p className="mt-6 text-sm md:text-lg font-light md:w-4/5 mx-auto">
                    TBHealth Pay enables hospitals and clinics to collect payments,
                    manage patient bills, split revenue, and hold funds in escrow
                    until services are completed — ensuring trust for both patients
                    and providers.
                </p>
            </section>

            {/* TESTIMONIALS */}
            <section className="bg-[rgba(38,161,129,0.1)] mt-20 py-20">
                <div className="text-center mb-12">
                    <p className="text-sm font-light">TESTIMONIALS</p>
                    <h2 className="text-3xl md:text-5xl font-bold text-primary">
                        Trusted by Healthcare Providers
                    </h2>
                </div>

                <div className="flex flex-col md:flex-row gap-8 w-[90%] mx-auto">
                    <Testimonial
                        img={doctor}
                        text="TBHealth Pay has transformed how we collect payments. No more delays or disputes."
                        name="Dr. Emma Johnson"
                        role="Medical Director"
                        org="Velocare Hospital"
                    />
                    <Testimonial
                        img={sarah}
                        text="The escrow feature gives our patients confidence and improves payment compliance."
                        name="Azuka Gift"
                        role="Finance Manager"
                        org="Alonge Medical Center"
                    />
                    <Testimonial
                        img={michael}
                        text="We now receive payments instantly and reconcile bills effortlessly."
                        name="Dr. Adeniji Femi"
                        role="Clinic Director"
                        org="Modupe Clinic"
                    />
                </div>
            </section>

            {/* CTA */}
            <section className="bg-primary text-white text-center py-20 px-6">
                <h2 className="text-2xl md:text-5xl font-semibold">
                    Start Collecting Payments Today
                </h2>
                <p className="mt-4 text-sm md:text-xl font-light">
                    Join hospitals across Africa using TBHealth Pay for fast, secure healthcare payments.
                </p>
                <div className="mt-8">
                    <Link to="/register">
                        <Button cta="Create Free Account" />
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    )
}

const Stat = ({ title, start, end, suffix = '' }) => (
    <div className="w-[45%] md:w-[22%] text-center">
        <h3 className="text-3xl md:text-5xl font-bold text-black">
            <CountUp start={start} end={end} interval={30} />
            {suffix}
        </h3>
        <p className="text-sm md:text-xl">{title}</p>
    </div>
)

const Testimonial = ({ img, text, name, role, org }) => (
    <div className="bg-white p-6 text-center flex flex-col items-center">
        <img src={img} alt={name} className="rounded-full -mt-20 mb-4" />
        <p className="text-sm font-light">{text}</p>
        <h3 className="mt-4 text-lg font-semibold text-primary">{name}</h3>
        <img src={star} alt="rating" className="w-32 my-2" />
        <p className="text-sm">{role}</p>
        <p className="text-sm font-light">{org}</p>
    </div>
)

export default Home
// import React from 'react'
// import Navbar from '../components/Navbar'

// import Footer from '../components/Footer'
// import { Link } from 'react-router-dom'
// import pattern from '../assets/pattern.webp'
// import loginpattern from '../assets/login-pattern.webp'
// import loginpattern2 from '../assets/login-pattern2.webp'

// import plus from '../assets/plus.webp'
// import doctor from '../assets/doctor.webp'
// import sarah from '../assets/sarah.webp'
// import michael from '../assets/michael.webp'

// import star from '../assets/star.webp'

// import mockup from '../assets/mockup.webp'
// import CountUp from '../components/CountUp'
// import Button from '../components/Button'


// const Home = () => {
//   return (

//     <div className="flex flex-col">
//           <Navbar/>

//       <section className="hero pb-[15dvh] flex flex-col bg-cover bg-primary text-white py-20 md:py-14 md:h-dvh mt-20" >
//         <h2 className='p-2 sm:p-4 pb-3 text-2xl font-bold md:text-3xl lg:text-5xl md:w-4/5 mx-auto text-center'> Smart Healthcare Payments, Simplified.</h2>
// <p className='text-sm p-4 sm:px-8 sm:py-4 text-center font-light md:text-[16px] lg:text-xl pt-0 md:w-4/5 mx-auto'>TBHealth Pay helps hospitals accept payments instantly, manage billing,
// //                     and ensure secure settlements — all in one powerful platform.</p>
//   <img className='absolute bottom-0 h-full -[-90dvh] md:bottom-[-80px] w-full z-20  hidden md:block' src={pattern} alt="Pattern Img" />
//   <img className='absolute top-0 left--8 h-[-90dvh] md:bottom-[-80px] w-full z-20 md:hidden' src={loginpattern} alt="Pattern Img" />

//   <img className='absolute top-20 z-10 hidden  md:block' src={plus} alt="Hospital plus image" />
//   <img className='absolute top-4 h-full left-0 z-10 md:hidden' src={loginpattern2} alt="Hospital plus image" />
// <div className="position z-20 mb-2 text-center sm:hidden">      <Link to='/register'>
//       <Button cta="Get Started"  />

// </Link>
// </div>
//       </section>
//       <div className="mockup relative top-0 place-content-center">
//   <img className='w-full mx-auto absolute top-[-16dvh] md:top-[-50dvh] lg:top-[-63dvh] z-20 md:max-w-7xl animate-oscillate' src={mockup} alt="Mockup" />
// </div>
//       <section className=" md:w-3/4 mx-auto flex gap-4 justify-between items-center relative mt-40 sm:mt-[15rem] lg:mt-[22rem] flex-wrap px-4 lg:px-6">
//         <div className="flex flex-col items-center justify-center gap-2 w-[40%]">
//           <h2 className='text-black text-3xl md:text-5xl font-bold'><CountUp start={0} end={10} interval={30} /></h2>
//           <p className='text-sm md:text-2xl text-black font-normal'>Hospitals Onboardeds</p>
//         </div>
//         <div className="w-[40%] flex flex-col items-center justify-center gap-2">
//           <h2 className='text-black text-3xl md:text-5xl font-bold'><CountUp start={0} end={50000} interval={30} /></h2>
//           <p className='text-sm md:text-2xl text-black font-normal'>Monthly Transaction</p>
//         </div>
//         <div className="w-[40%] flex flex-col items-center justify-center gap-2">
//           <h2 className='text-black text-3xl md:text-5xl font-bold'><CountUp start={450} end={500} interval={30} /></h2>
//           <p className='text-sm md:text-2xl text-black font-normal'>Successful Payments</p>
//         </div>
//         <div className="w-[40%] flex flex-col items-center justify-center gap-2">
//           <h2 className='text-black text-3xl md:text-5xl font-bold'><CountUp start={750} end={800} interval={30} /></h2>
//           <p className='text-sm md:text-2xl text-black font-normal'>Cities Covered</p>
//         </div>
//       </section>
//       <section className="flex flex-col items-center justify-center gap-4 p-4 mt-4">
//       <Link className='mt-10' to='/register'>
//       <Button cta="Get Started"  />

// </Link>
//       <div className="my-10 flex flex-col justify-center items-center">
//       <h2 className='p-4 pb-4 text-2xl font-bold md:text-3xl lg:text-5xl md:w-4/5 mx-auto text-center text-primary'>Built for Healthcare Payments</h2>
//         <p className='text-sm p-8 text-black text-center font-light md:text-[16px] lg:text-xl  pt-0 md:w-4/5 mx-auto'>TBHealth Pay enables hospitals and clinics to collect payments,
// //                     manage patient bills, split revenue, and hold funds in escrow
// //                     until services are completed — ensuring trust for both patients
// //                     and providers.</p>
//       </div>
//       </section>
//       <section className="flex flex-col gap-4 bg-[rgba(55,106,234,0.11)]">
//       <div className="flex flex-col gap-4 items-center justify-center py-12">
//         <p className='text-2xl font-light'>TESTIMONIALS</p>
//         <h2 className='text-3xl p-2 px-4  md:text-5xl font-bold text-primary text-center'>Trusted By Healthcare Providers</h2>
//       </div>
//       <div class="flex flex-col gap-8 md:flex-row w-[90%] mx-auto mt-0 mb-20">

// {/* <!-- first_box --> */}
// <div class="flex sm:w-1/3 flex-col p-4 items-center justify-center text-black bg-white mt-20">
//   <div class="relative top-0 mt-[-7rem] mb-5">
//     <img class="rounded-[50%]" src={doctor} alt="Doctor"/>

//   </div>
//   <p class="text-sm font-light text-black text-center">TBHealth Pay has transformed how we collect payments. No more delays or disputes.</p>
//   <div class="flex flex-col gap-3 items-center justify-center">
//     <h3 className='text-xl font-semibold text-primary'>Dr. Emma Johnson</h3>
//     <img class="w-40" src={star} alt="star rating" />
//   </div>
//   <div class="flex flex-col justify-center items-center">
//     <h4 className='text-sm font-medium'>Chief Medical Officer</h4>
//     <p class="text-sm font-light">
//     Velocare Hospital    </p>
//   </div>
// </div>
// {/* <!-- second_box --> */}
// <div class="sm:w-1/3 flex flex-col p-4 items-center justify-center text-black bg-white  mt-20">
//   <div class="relative top-0 mt-[-7rem] mb-5">
//     <img class="rounded-[50%]" src={sarah} alt="Doctor"/>

//   </div>
//   <p class="text-sm font-light text-black text-center">The escrow feature gives our patients confidence and improves payment compliance.</p>
//   <div class="flex flex-col gap-3 items-center justify-center">
//     <h3 className='text-xl font-semibold text-primary'>Azuka Gift</h3>
//     <img class="w-40" src={star} alt="star rating" />
//   </div>
//   <div class="flex flex-col justify-center items-center">
//     <h4 className='text-sm font-medium'>Administrative Manager</h4>
//     <p class="text-sm font-light">
//     Alonge Medical Center
//     </p>
//   </div>
// </div>
//  {/* third box  */}
//  <div class="sm:w-1/3 flex flex-col p-4 items-center justify-center text-black bg-white mt-20">
//   <div class="relative top-0 mt-[-7rem] mb-5">
//     <img class="rounded-[50%]" src={michael} alt="Doctor"/>

//   </div>
//   <p class="text-sm font-light text-black text-center">We now receive payments instantly and reconcile bills effortlessly.</p>
//   <div class="flex flex-col gap-3 items-center justify-center">
//     <h3 className='text-xl font-semibold text-primary'>Dr. Adeniji Femi</h3>
//     <img class="w-40" src={star} alt="star rating" />
//   </div>
//   <div class="flex flex-col justify-center items-center">
//     <h4 className='text-sm font-medium'>Clinic Director</h4>
//     <p class="text-sm font-light">
//     Modupe Clinic    </p>
//   </div>
// </div>
// </div>
//       </section>
//       <section className="bg-primary flex flex-col items-center justify-center gap-6 my-20 mb-10 py-20 px-10 text-white">
//         <h2 className='text-2xl md:text-5xl font-semibold'>Start Collecting Payments Today.</h2>
//         <p className="text-sm sm:text-xl font-light text-center">Join hospitals across Africa using TBHealth Pay for fast, secure healthcare payments.</p>
//         <Link to='/register'>
//       <Button cta="Get Started"  />

// </Link>      </section>
//       <Footer />

//     </div>
//   )
// }

// export default Home