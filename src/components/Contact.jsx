import React from 'react'
import Header from './Header'
import './Contact.css'
import { IoIosArrowRoundForward } from "react-icons/io";
import Footer from './Footer';

function Contact() {
  return (
   <>
   <Header/>

   <div class="container-fluid sheet183">
   <div class="container sheet184">
    <div class="row sheet185">
      <div class="col-md-6 sheet186">
      <h1>Contact Us</h1>
      <p>the act or state of touching; a touching or meeting, as of two things or people.
         immediate proximity or association. an acquaintance, colleague, or relative through whom 
         a person can gain access to information, favors, influential people, and the like.</p>
         </div>
    </div>
   </div>
   </div>

   <div class="container sheet187">
    <div class="row sheet188">
        <div class="col-md-3 sheet189">
            <h4>Call us</h4>
            <span>+48 0021-32-12</span>
            <h4>EMAIL</h4>
            <p>shop@company.com</p>
        </div>

         <div class="col-md-2 sheet190">
            <h4>Address:</h4>
            <p>1093 Marigold Lane,<br/>
            Coral Way, Miami,<br/>
            Florida, 33169</p>
        </div>

        <div class="col-md-6 sheet191">
            <h2>Contact Form</h2>

 <form class="form1">
      <div class="row sheet192">
      <div class="col-md-6 sheet193">
      <label for="first name" class="sheet194">First Name</label>
      <input type="name" class="sheet195" placeholder='First Name'/>
      </div>

      <div class="col-md-6 sheet196">
      <label for="last name" class="sheet197">Last Name</label>
      <input type="name" class="sheet198" placeholder='Last Name'/>
      </div>
      </div>

      <div class="row sheet199">
      <div class="col-md-6 sheet200">
      <label for="email" class="sheet201">Email address</label>
      <input type="email" class="sheet202" placeholder='shop@company.com'/>
      </div>

      <div class="col-md-6 sheet203">
      <label for="phone number" class="sheet204">Phone Number</label>
      <input type="tel" class="sheet205" placeholder='Phone Number'/>
      </div>
      </div>

      <div class="row sheet206">
      <div class="sheet207">
      <label for="description" class="sheet208">Description</label>
      <textarea type="text" class="sheet209" placeholder='How can i help you ?'/>
      </div>
      </div>
     
       <a class="btn btn93" href='#'>
                   Send Message <IoIosArrowRoundForward />
                    </a>  
   </form>
        </div>
    </div>
   </div>

   <div class="sheet210">
    <iframe src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d2382.0178466809334!2d-6.262118173753494!3d53.3429367249792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1s1-2%20adam%20court%20sr%C3%A1id%20grafton%20dublin%202%20d02%20w0y7%20ireland!5e0!3m2!1sen!2sus!4v1757492299801!5m2!1sen!2sus"  />
   </div>
  <Footer/>
   </>
  )
}

export default Contact