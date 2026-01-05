import React from 'react'
import './Haven.css'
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
import haven from '../assets/haven.webp';
import Footer from './Footer';

function Haven() {
  return (
    <>
    <Header/>

    <div class="container-fluid sheet388">
                    <div class="container sheet389">
                      <div class="sheet390">
                        <a href='/' class="btn btn131">
                           <IoIosArrowRoundBack class="icon91"/>Back to Home
                        </a>
                      </div>
              
                      <div class="sheet391">
                        <h1>The Scented Haven</h1>
                      </div>
              
                      <div class="sheet392">
                         <a href='' class="btn btn132">
                          New
                        </a>
              
                        <a href='' class="btn btn133">
                          Category:article
                        </a>
              
                         <a href='' class="btn btn134">
                          Date: November 16, 2023
                        </a>
                      </div>
                    </div>
                  </div>
          
                      <div class="container sheet393">
                        <div class="row sheet394">
                          <div class="col-md-8 sheet395">
                             <img src={haven}/>
                             <div class='row sheet396'>
                             <div class="col-md-2 sheet397">
                              <p>work do</p>
                             </div>
                  
                              <div class="col-md-2 sheet398">
                              <p><SlCalender /> November 16,2023</p>
                             </div>
                  
                             <div class="col-md-1 sheet399">
                              <p>news</p>
                             </div>
                  
                             <div class="col-md-2 sheet400">
                              <p><BiComment /> 1comment</p>
                             </div>
                              
                            <div class="col-md-2 sheet401">
                             <a href='#' class="sheet402">
                              <IoShareOutline /> Share
                              </a>
                            </div>
                  
                            <div class="col-md-2 sheet403">
                             <a href='#' class="sheet404">
                                 <LuTag /> Article
                              </a>
                            </div>
                             </div>
                  
                             <div class="sheet405">
                            <h1>The Scented Haven</h1>
                            <h4>Our raw materials derived from nature delivered to us with love by the 
                            farmers and the distillers. And since we take a lot from them, we try to give it
                            back. We give away one percent of our gross annual sale for the education of 
                            underprivileged kids – the children of farmers and the labor in distilleries.</h4>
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
                  
                             <div class="sheet406">
                              <img src={blog1}/>
                             </div>
                  
                             <div class="sheet407">
                              <p>At its core, Good Vibes Only Perfume reveals a subtle hint of tropical fruits, 
                              adding a touch of exoticism and playfulness to the fragrance. The succulent notes of 
                              pineapple and mango transport you to a sun-kissed paradise, where worries melt away and 
                              a sense of carefree joy fills the air.The fragrance settles into a comforting base that 
                              wraps you in a warm embrace.</p>
                             </div>
                  
                             <div class="sheet408">
                              <h3><ImQuotesLeft /> At the heart of the fragrance, a mesmerizing bouquet of 
                            delicate flowers unfolds. The velvety petals of jasmine and rose intertwine, 
                            exuding an intoxicating floral symphony that evokes a sense of timeless grace 
                            and sophistication. The floral accord is further enriched with hints of 
                            ylang-ylang, adding a touch of exotic allure and sensuality.</h3>
                             </div>
                          </div>
                  
                        <div class="col-md-4 sheet409">
                          <div class="sheet410">
                            <h2>Recent Articles</h2>
                          </div>
                  
                          <div class="sheet411">
                            <img src={aromatic}/>
                            <div class="sheet412">
                            <span>Article</span>
                            <h4>Aromatic Anonymous</h4>
                            <p>We understand that fragrances are subjective. So break the seal, 
                            open the cap, and try the perfume. If you do not absolutely love it, we will</p>
                            <a href='/aromatic' class="btn btn135">
                            Read More <IoIosArrowRoundForward />
                            </a>
                            <h6>November 16 , 2023</h6>
                            </div>
                            </div>
                  
                              <div class="sheet413">
                                <img src={diaries}/>
                              <div class="sheet414">
                                <span>Article</span>
                                <h4>The perfume Diaries</h4>
                                <p>Fragrance microcapsule pigment is an encapsulated fragrance produced by 
                                micro-encapsulation technology and can be applied in textile finishing.. </p>
                                <a href='/diaries' class="btn btn136">
                                Read More <IoIosArrowRoundForward />
                                </a>
                                <h6>November 16 , 2023</h6>
                              </div>
                              </div>
                  
                              <div class="sheet415">
                                <h4>Categories</h4>
                                <a href='#' class="btn btn137">
                                Article
                                </a>
                              </div>
                              
                  
                  <div class="sheet416">
                   <form class="form6">
                    <h2>Leave Comment</h2>
                        <input type="name" class="sheet417" placeholder='Name'/>
                  
                        <input type="email" class="sheet418" placeholder='Email'/>
                  
                        <input type="message" class="sheet419" placeholder='Message'/>
                  
                        <a class="btn btn138" href='#'>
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

export default Haven