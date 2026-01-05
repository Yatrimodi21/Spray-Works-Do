import React from 'react'
import Header from './Header'
import './Aboutus.css'
import aboutimg1 from '../assets/aboutimg1.webp';
import aboutimg2 from '../assets/aboutimg2.webp';
import { FaLuggageCart } from "react-icons/fa";
import { LuBadgePercent } from "react-icons/lu";
import { IoCall } from "react-icons/io5";
import Footer from './Footer';



function Aboutus() {
  return (
    <>
    <Header/>

    <div class="container-fluid sheet105">
   <div class="container sheet106">
    <div class="row sheet107">
      <div class="col-md-6 sheet108">
      <h1>About Us</h1>
      <p>The style of an "About Us" page can vary depending on the company and its target audience.
         However, there are some general tips that can help you create a well-written and engaging 
         "About Us" page.</p>
         </div>
    </div>
   </div>
   </div>

   <div class="container sheet109">
    <div class="row sheet110">
        <h1>Our Cosmic Vision</h1>
        <div class="col-md-6 sheet111">
            <p>At Sprays, we are dedicated to bringing the marvels of the universe closer to you. 
            Explore the wonders of space, embark on interstellar adventures,
            and dive into the mysteries of the cosmos right here with us.</p>
            <div class="sheet112">
                <p>Delve into the infinite expanse of space at [Space Theme Name]. 
                Join us on a journey of discovery as we uncover the secrets of distant galaxies, 
                marvel at celestial phenomena, and ignite a passion for exploration among visitors 
                of all ages.</p>
            </div>
        </div>

        <div class="col-md-6 sheet113">
            <p>Step into a realm of cosmic exploration and scientific wonderment at [Space Theme Name].
                 Our mission is to inspire curiosity about the universe, offering a gateway to the stars 
                 and fostering a deeper understanding of the vastness beyond our planet.</p>
            <div class="sheet114">
                <p>Sprays invites you to transcend boundaries and venture into the endless expanse of space.
                   Immerse yourself in a realm where imagination meets scientific discovery, and embark on 
                   an odyssey through the captivating realms of the universe.</p>
            </div>
        </div>
    </div>
   </div>

   <div class="container sheet115">
    <h1>Our Spectacular Space-themed Experience Center</h1>
   </div>

   <div class="container sheet116">
    <div class="row sheet117">
        <div class="col-md-6 sheet118">
            <h2>Cosmos Unveiled</h2>
            <p>Welcome to Cosmos Unveiled, where the mysteries of the cosmos await your discovery.
             Step into our space-themed sanctuary and explore the vastness of the universe through 
             interactive exhibits, captivating visuals, and a celebration of humanity's quest to 
             understand the infinite expanse above us.</p>
             <div class="sheet119">
                <p>Celestial Adventures is your gateway to a universe of knowledge and wonder.
                 We're dedicated to providing an immersive experience where you can delve into 
                 the realms of astronomy, space exploration, and the beauty of the night sky. 
                 Let's embark on an extraordinary cosmic expedition together.</p>
             </div>
        </div>
        <div class="col-md-6 sheet120">
            <img src={aboutimg1}/>
        </div>
    </div>
   </div>

    <div class="container sheet121">
    <div class="row sheet122">
        <div class="col-md-6 sheet123">
            <img src={aboutimg2}/>
        </div>
        <div class="col-md-6 sheet124">
            <h2>Space Explorers' Hub</h2>
            <p>Welcome to the Space Explorers' Hub, where curiosity knows no bounds. 
            Our mission is to cultivate a community of space enthusiasts, offering engaging 
            experiences and interactive exhibits that celebrate the infinite wonders of the cosmos. 
            Come and join our journey into the unknown.</p>
             <div class="sheet125">
                <p>At Discovering the Universe, we believe in the power of exploration and discovery. 
                Join us in unraveling the mysteries of space, from the wonders of galaxies to the
                exploration of distant planets. Let's ignite your imagination and fuel your fascination
                with the cosmos.</p>
             </div>
        </div>
        
    </div>
   </div>

   <div class="container sheet126">
    <h1>About our Services</h1>
    <div class="sheet127">
        <p>Our mission is to empower individuals with knowledge and facilitate meaningful 
        connections through our platform.We understand the importance of reliable and up-to-date
        information in today's fast-paced world.</p>
    </div>
   </div>

   <div class="container sheet128">
    <div class="row sheet129">
        <div class="col-md-4 sheet130">
            <h4>Fast Delivery</h4>
        <div class="icon81">
            <FaLuggageCart />
        </div>
         <p>The specific delivery time will vary depending on the shipping address
         and the selected delivery option. Customers can track their order online to</p>
        </div>

        <div class="col-md-4 sheet131">
            <h4>Many offers</h4>
        <div class="icon82">
            <LuBadgePercent/>
        </div>
         <p>CMS also offers a variety of training and technical assistance to help providers 
         and state agencies meet their responsibilities under Medicare,</p>
        </div>

        <div class="col-md-4 sheet132">
            <h4>24/7 support</h4>
        <div class="icon83">
            <IoCall />
        </div>
         <p>CMS Service support is available 24 hours a day, 7 days a week. You can reach them by phone,
         email, or chat. Here are the contact information for CMS Service support.</p>
        </div>
    </div>
   </div>
   <Footer/>
   
    </>
  )
}

export default Aboutus