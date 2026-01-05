import React from 'react'
import './Privacy.css'
import Header from './Header'
import { LuDot } from "react-icons/lu";
import Footer from './Footer';


function Privacy() {
  return (
   <>
   <Header/>

    <div class="container-fluid sheet211">
   <div class="container sheet212">
    <div class="row sheet213">
      <div class="col-md-6 sheet214">
      <h1>Privacy Policy</h1>
      <p>There are significant differences between the EU data protection and US data privacy laws.
        These standards must be met not only by businesses operating in the EU but also by any
        organization that transfers personal information collected concerning citizens of the EU..</p>
         </div>
    </div>
   </div>
   </div>

   <div class="container sheet215">
    <div class="sheet216">
      <h1>Policy Privacy</h1>
      <p>When you visit the Site, we automatically collect certain information about your device, 
        including information about your web browser, IP address, time zone, and some of the cookies 
        that are installed on your device. Additionally, as you browse the Site, we collect information 
        about the individual web pages or products that you view, what websites or search terms referred 
        you to the Site, and information about how you interact with the Site. We refer to this 
        automatically-collected information as “Device Information”.</p>
    </div>
    <div class="sheet217">
      <p>Additionally when you make a purchase or attempt to make a purchase through the Site,
      we collect certain information from you, including your name, billing address, shipping address,
      payment information, email address, and phone number. We refer to this information as “Order 
      Information”.When we talk about “Personal Information” in this Privacy Policy, we are talking both 
      about Device Information and Order Information.</p>
    </div>
    <div class="sheet218">
      <h1>How do we use your personal information?</h1>
      <p>We use the Order Information that we collect generally to fulfill any orders placed through 
      the Site (including processing your payment information, arranging for shipping, and providing 
      you with invoices and/or order confirmations). Additionally, we use this Order Information to:</p>
    </div>
    <div class="sheet219">
      <p><LuDot />Communicate with you.</p>
      <p><LuDot />Screen our orders for potential risk or fraud.</p>
      <p><LuDot />When in line with the preferences you have shared with us.</p>
      <p><LuDot />provide you with information or advertising relating to our products or services.</p>
      <p>We use the Device Information that we collect to help us screen for potential risk and fraud
      (in particular, your IP address), and more generally to improve and optimize our Site (for example,
      by generating analytics about how our customers browse and interact with the Site, and to assess 
      the success of our marketing and advertising campaigns).</p>
    </div>
   </div>
   <Footer/>
   </>
  )
}

export default Privacy