import React from 'react'
import './Diaries.css'
import Header from './Header'
import { IoIosArrowRoundBack } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import { SlCalender } from "react-icons/sl";
import { BiComment } from "react-icons/bi";
import { IoShareOutline } from "react-icons/io5";
import { LuTag } from "react-icons/lu";
import { ImQuotesLeft } from "react-icons/im";
import aromatic from '../assets/aromatic.webp';
import blog1 from '../assets/blog1.webp';
import diaries from '../assets/diaries.webp';
import Footer from './Footer';


function Diaries() {
  return (
    
    <>
    <Header/>

    <div class="container-fluid sheet293">
          <div class="container sheet294">
            <div class="sheet295">
              <a href='/' class="btn btn107">
                 <IoIosArrowRoundBack class="icon87"/>Back to Home
              </a>
            </div>
    
            <div class="sheet296">
              <h1>The perfume Diaries</h1>
            </div>
    
            <div class="sheet297">
               <a href='' class="btn btn108">
                New
              </a>
    
              <a href='' class="btn btn109">
                Category:article
              </a>
    
               <a href='' class="btn btn110">
                Date: November 16, 2023
              </a>
            </div>
          </div>
        </div>

            <div class="container sheet298">
              <div class="row sheet299">
                <div class="col-md-8 sheet300">
                   <img src={diaries}/>
                   <div class='row sheet301'>
                   <div class="col-md-2 sheet302">
                    <p>work do</p>
                   </div>
        
                    <div class="col-md-2 sheet303">
                    <p><SlCalender /> November 16,2023</p>
                   </div>
        
                   <div class="col-md-1 sheet304">
                    <p>news</p>
                   </div>
        
                   <div class="col-md-2 sheet305">
                    <p><BiComment /> 1comment</p>
                   </div>
                    
                  <div class="col-md-2 sheet306">
                   <a href='#' class="sheet307">
                    <IoShareOutline /> Share
                    </a>
                  </div>
        
                  <div class="col-md-2 sheet308">
                   <a href='#' class="sheet309">
                       <LuTag /> Article
                    </a>
                  </div>
                   </div>
        
                   <div class="sheet310">
                    <h1>The Perfume Diaries</h1>
                    <h4>Fragrance microcapsule pigment is an encapsulated fragrance produced by 
                    micro-encapsulation technology and can be applied in textile finishing and the 
                    process for scented materials.</h4>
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
        
                   <div class="sheet311">
                    <img src={blog1}/>
                   </div>
        
                   <div class="sheet312">
                    <p>At its core, Good Vibes Only Perfume reveals a subtle hint of tropical fruits, 
                    adding a touch of exoticism and playfulness to the fragrance. The succulent notes of 
                    pineapple and mango transport you to a sun-kissed paradise, where worries melt away and 
                    a sense of carefree joy fills the air.The fragrance settles into a comforting base that 
                    wraps you in a warm embrace.</p>
                   </div>
        
                   <div class="sheet313">
                    <h3><ImQuotesLeft /> Bella Vita Organic Gold Woman is a luxurious and captivating fragrance that 
                    embodies the essence of elegance, femininity, and empowerment. It is a scent designed 
                    to celebrate the radiance and beauty of the modern woman.</h3>
                   </div>
                </div>
        
              <div class="col-md-4 sheet314">
                <div class="sheet315">
                  <h2>Recent Articles</h2>
                </div>
        
                <div class="sheet316">
                  <img src={aromatic}/>
                  <div class="sheet317">
                  <span>Article</span>
                  <h4>Aromatic Anonymous</h4>
                  <p>We understand that fragrances are subjective. So break the seal, 
                  open the cap, and try the perfume. If you do not absolutely love it, we will</p>
                  <a href='/aromatic' class="btn btn111">
                  Read More <IoIosArrowRoundForward />
                  </a>
                  <h6>November 16 , 2023</h6>
                  </div>
                  </div>
        
                    <div class="sheet318">
                      <img src={diaries}/>
                    <div class="sheet319">
                      <span>Article</span>
                      <h4>The perfume Diaries</h4>
                      <p>Fragrance microcapsule pigment is an encapsulated fragrance produced by 
                      micro-encapsulation technology and can be applied in textile finishing.. </p>
                      <a href='#' class="btn btn112">
                      Read More <IoIosArrowRoundForward />
                      </a>
                      <h6>November 16 , 2023</h6>
                    </div>
                    </div>
        
                    <div class="sheet320">
                      <h4>Categories</h4>
                      <a href='#' class="btn btn113">
                      Article
                      </a>
                    </div>
                    
        
        <div class="sheet321">
         <form class="form3">
          <h2>Leave Comment</h2>
              <input type="name" class="sheet322" placeholder='Name'/>
        
              <input type="email" class="sheet323" placeholder='Email'/>
        
              <input type="message" class="sheet324" placeholder='Message'/>
        
              <a class="btn btn114" href='#'>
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

export default Diaries