import React from 'react'
import './Article.css'
import Header from './Header'
import { IoIosArrowRoundBack } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoMdContact } from "react-icons/io";
import { SlCalender } from "react-icons/sl";
import { BiComment } from "react-icons/bi";
import { IoShareOutline } from "react-icons/io5";
import { LuTag } from "react-icons/lu";
import { ImQuotesLeft } from "react-icons/im";
import aromatic from '../assets/aromatic.webp';
import blog1 from '../assets/blog1.webp';
import diaries from '../assets/diaries.webp';
import Footer from './Footer'

function Article() {
  return (
   <>
   <Header/>

    <div class="container-fluid sheet257">
         <div class="container sheet258">
           <div class="sheet259">
             <a href='/blog' class="btn btn99">
                <IoIosArrowRoundBack class="icon81"/>Back to Home
             </a>
           </div>
   
           <div class="sheet260">
             <h1>Aromatics Anonymous</h1>
           </div>
   
           <div class="sheet261">
              <a href='' class="btn btn100">
               New
             </a>
   
             <a href='' class="btn btn101">
               Category:article
             </a>
   
              <a href='' class="btn btn102">
               Date: November 16, 2023
             </a>
           </div>
         </div>
       </div>
   
       <div class="container sheet262">
         <div class="row sheet263">
           <div class="col-md-8 sheet264">
              <img src={aromatic}/>
              <div class='row sheet265'>
              <div class="col-md-2 sheet266">
               <p>work do</p>
              </div>
   
               <div class="col-md-2 sheet267">
               <p><SlCalender /> November 16,2023</p>
              </div>
   
              <div class="col-md-1 sheet268">
               <p>news</p>
              </div>
   
              <div class="col-md-2 sheet269">
               <p><BiComment /> 1comment</p>
              </div>
               
             <div class="col-md-2 sheet270">
              <a href='#' class="sheet271">
               <IoShareOutline /> Share
               </a>
             </div>
   
             <div class="col-md-2 sheet272">
              <a href='#' class="sheet273">
                  <LuTag /> Article
               </a>
             </div>
              </div>
   
              <div class="sheet274">
               <h1>Aromatics Anonymous</h1>
               <h4>We understand that fragrances are subjective. So break the seal, open the cap,
               and try the perfume. If you do not absolutely love it, we will generate a return 
               pickup and replace it until you find your signature scent – or even issue a 100% 
               refund. All the cost of pickup and delivery will be taken care of by us.</h4>
               <p>Good Vibes Only Perfume is a delightful fragrance that encapsulates the essence of 
               positivity, joy, and a carefree spirit. It is a scent that radiates happiness and spreads 
               a contagious aura of optimism wherever it goes.The initial burst of Good Vibes Only Perfume
               is like a sunlit citrus explosion. The vibrant notes of juicy oranges and zesty lemons 
               instantly uplift your mood, creating a feeling of pure bliss and energy. These invigorating 
               citrus notes awaken your senses and set the stage for a refreshing olfactory journey.As the 
               fragrance unfolds, a bouquet of blooming flowers takes center stage. The delicate petals 
               of jasmine and lily of the valley embrace you with their sweet, floral embrace. The floral 
               accords exude a sense of femininity and grace, evoking feelings of warmth and serenity.</p>
              </div>
   
              <div class="sheet275">
               <img src={blog1}/>
              </div>
   
              <div class="sheet276">
               <p>At its core, Good Vibes Only Perfume reveals a subtle hint of tropical fruits, 
               adding a touch of exoticism and playfulness to the fragrance. The succulent notes of 
               pineapple and mango transport you to a sun-kissed paradise, where worries melt away and 
               a sense of carefree joy fills the air.The fragrance settles into a comforting base that 
               wraps you in a warm embrace.</p>
              </div>
   
              <div class="sheet277">
               <h3><ImQuotesLeft /> Bella Vita Organic Gold Woman is a luxurious and captivating fragrance that 
               embodies the essence of elegance, femininity, and empowerment. It is a scent designed 
               to celebrate the radiance and beauty of the modern woman.</h3>
              </div>
           </div>
   
         <div class="col-md-4 sheet278">
           <div class="sheet279">
             <h2>Recent Articles</h2>
           </div>
   
           <div class="sheet280">
             <img src={aromatic}/>
             <div class="sheet281">
             <span>Article</span>
             <h4>Aromatic Anonymous</h4>
             <p>We understand that fragrances are subjective. So break the seal, 
             open the cap, and try the perfume. If you do not absolutely love it, we will</p>
             <a href='/aromatic' class="btn btn103">
             Read More <IoIosArrowRoundForward />
             </a>
             <h6>November 16 , 2023</h6>
             </div>
             </div>
   
               <div class="sheet282">
                 <img src={diaries}/>
               <div class="sheet283">
                 <span>Article</span>
                 <h4>The perfume Diaries</h4>
                 <p>Fragrance microcapsule pigment is an encapsulated fragrance produced by 
                 micro-encapsulation technology and can be applied in textile finishing.. </p>
                 <a href='/diaries' class="btn btn104">
                 Read More <IoIosArrowRoundForward />
                 </a>
                 <h6>November 16 , 2023</h6>
               </div>
               </div>
   
               <div class="sheet284">
                 <h4>Categories</h4>
                 <a href='#' class="btn btn105">
                 Article
                 </a>
               </div>
   
               <div class="sheet285">
                 <h4>1 comment</h4>
               </div>
   
               <div class="sheet286">
                 <div class="sheet287">
                  <IoMdContact class="icon86"/>
                 </div>
   
                 <div class="sheet288">
                   <h5>Hello</h5>
                   <p>January 23,2025</p>
                   <p>Hello Testing</p>
                 </div>
               </div>
   
   <div class="sheet289">
    <form class="form2">
     <h2>Leave Comment</h2>
         <input type="name" class="sheet290" placeholder='Name'/>
   
         <input type="email" class="sheet291" placeholder='Email'/>
   
         <input type="message" class="sheet292" placeholder='Message'/>
   
         <a class="btn btn106" href='#'>
           Post Comment
         </a>  
         </form>
               </div>
         </div>
         </div>
       </div>

       <Footer/>
   </>
  )
}

export default Article