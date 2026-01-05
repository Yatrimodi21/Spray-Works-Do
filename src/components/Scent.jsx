import React from 'react'
import './Scent.css'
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
import scent from '../assets/scent.webp';
import Footer from './Footer';

function Scent() {
  return (
    <>
    <Header/>

      <div class="container-fluid sheet356">
                <div class="container sheet357">
                  <div class="sheet358">
                    <a href='/' class="btn btn123">
                       <IoIosArrowRoundBack class="icon90"/>Back to Home
                    </a>
                  </div>
          
                  <div class="sheet359">
                    <h1>The Scent Scribe</h1>
                  </div>
          
                  <div class="sheet360">
                     <a href='' class="btn btn124">
                      New
                    </a>
          
                    <a href='' class="btn btn125">
                      Category:article
                    </a>
          
                     <a href='' class="btn btn126">
                      Date: November 16, 2023
                    </a>
                  </div>
                </div>
              </div>
      
                  <div class="container sheet361">
                    <div class="row sheet362">
                      <div class="col-md-8 sheet363">
                         <img src={scent}/>
                         <div class='row sheet364'>
                         <div class="col-md-2 sheet365">
                          <p>work do</p>
                         </div>
              
                          <div class="col-md-2 sheet366">
                          <p><SlCalender /> November 16,2023</p>
                         </div>
              
                         <div class="col-md-1 sheet367">
                          <p>news</p>
                         </div>
              
                         <div class="col-md-2 sheet368">
                          <p><BiComment /> 1comment</p>
                         </div>
                          
                        <div class="col-md-2 sheet369">
                         <a href='#' class="sheet370">
                          <IoShareOutline /> Share
                          </a>
                        </div>
              
                        <div class="col-md-2 sheet371">
                         <a href='#' class="sheet372">
                             <LuTag /> Article
                          </a>
                        </div>
                         </div>
              
                         <div class="sheet373">
                          <h1>The Scent Scribe</h1>
                          <h4>Thermal resistance: If high temperature needs to be applied, less 
                        than 10 minutes at 230℃ is recommended. A prolonged operation at high temperature 
                        higher than 75℃ must be avoided because fragrance microcapsule organic matters may 
                        be resolved at higher than 80℃.</h4>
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
              
                         <div class="sheet374">
                          <img src={blog1}/>
                         </div>
              
                         <div class="sheet375">
                          <p>At its core, Good Vibes Only Perfume reveals a subtle hint of tropical fruits, 
                          adding a touch of exoticism and playfulness to the fragrance. The succulent notes of 
                          pineapple and mango transport you to a sun-kissed paradise, where worries melt away and 
                          a sense of carefree joy fills the air.The fragrance settles into a comforting base that 
                          wraps you in a warm embrace.</p>
                         </div>
              
                         <div class="sheet376">
                          <h3><ImQuotesLeft /> There is a captivating depth to Whispering Jasmine 
                        that lingers, as warm base notes of sandalwood and musk intertwine with the 
                        floral bouquet. These earthy undertones add a sense of warmth and sensuality 
                        to the fragrance, leaving a lasting impression of elegance and grace.</h3>
                         </div>
                      </div>
              
                    <div class="col-md-4 sheet377">
                      <div class="sheet378">
                        <h2>Recent Articles</h2>
                      </div>
              
                      <div class="sheet379">
                        <img src={aromatic}/>
                        <div class="sheet380">
                        <span>Article</span>
                        <h4>Aromatic Anonymous</h4>
                        <p>We understand that fragrances are subjective. So break the seal, 
                        open the cap, and try the perfume. If you do not absolutely love it, we will</p>
                        <a href='/aromatic' class="btn btn127">
                        Read More <IoIosArrowRoundForward />
                        </a>
                        <h6>November 16 , 2023</h6>
                        </div>
                        </div>
              
                          <div class="sheet381">
                            <img src={diaries}/>
                          <div class="sheet382">
                            <span>Article</span>
                            <h4>The perfume Diaries</h4>
                            <p>Fragrance microcapsule pigment is an encapsulated fragrance produced by 
                            micro-encapsulation technology and can be applied in textile finishing.. </p>
                            <a href='/diaries' class="btn btn128">
                            Read More <IoIosArrowRoundForward />
                            </a>
                            <h6>November 16 , 2023</h6>
                          </div>
                          </div>
              
                          <div class="sheet383">
                            <h4>Categories</h4>
                            <a href='#' class="btn btn129">
                            Article
                            </a>
                          </div>
                          
              
              <div class="sheet384">
               <form class="form5">
                <h2>Leave Comment</h2>
                    <input type="name" class="sheet385" placeholder='Name'/>
              
                    <input type="email" class="sheet386" placeholder='Email'/>
              
                    <input type="message" class="sheet387" placeholder='Message'/>
              
                    <a class="btn btn130" href='#'>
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

export default Scent