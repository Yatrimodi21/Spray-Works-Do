import React from 'react'
import './Sentimental.css'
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
import sentimental from '../assets/sentimental.webp';
import Footer from './Footer';

function Sentimental() {
  return (
  <>
  <Header/>

  <div class="container-fluid sheet325">
            <div class="container sheet326">
              <div class="sheet327">
                <a href='/' class="btn btn115">
                   <IoIosArrowRoundBack class="icon89"/>Back to Home
                </a>
              </div>
      
              <div class="sheet328">
                <h1>Sentimental Surprices</h1>
              </div>
      
              <div class="sheet329">
                 <a href='' class="btn btn116">
                  New
                </a>
      
                <a href='' class="btn btn117">
                  Category:article
                </a>
      
                 <a href='' class="btn btn118">
                  Date: November 16, 2023
                </a>
              </div>
            </div>
          </div>
  
              <div class="container sheet329">
                <div class="row sheet330">
                  <div class="col-md-8 sheet331">
                     <img src={sentimental}/>
                     <div class='row sheet332'>
                     <div class="col-md-2 sheet333">
                      <p>work do</p>
                     </div>
          
                      <div class="col-md-2 sheet334">
                      <p><SlCalender /> November 16,2023</p>
                     </div>
          
                     <div class="col-md-1 sheet335">
                      <p>news</p>
                     </div>
          
                     <div class="col-md-2 sheet336">
                      <p><BiComment /> 1comment</p>
                     </div>
                      
                    <div class="col-md-2 sheet337">
                     <a href='#' class="sheet338">
                      <IoShareOutline /> Share
                      </a>
                    </div>
          
                    <div class="col-md-2 sheet339">
                     <a href='#' class="sheet340">
                         <LuTag /> Article
                      </a>
                    </div>
                     </div>
          
                     <div class="sheet341">
                      <h1>Sentimental Surprices</h1>
                      <h4>Aromatic microcapsule slowly releases a subtle fragrance, removing odor, 
                    relieving stress, and offering emotional stability and refreshing feel as the capsules 
                    are blown off by friction.</h4>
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
          
                     <div class="sheet342">
                      <img src={blog1}/>
                     </div>
          
                     <div class="sheet343">
                      <p>At its core, Good Vibes Only Perfume reveals a subtle hint of tropical fruits, 
                      adding a touch of exoticism and playfulness to the fragrance. The succulent notes of 
                      pineapple and mango transport you to a sun-kissed paradise, where worries melt away and 
                      a sense of carefree joy fills the air.The fragrance settles into a comforting base that 
                      wraps you in a warm embrace.</p>
                     </div>
          
                     <div class="sheet344">
                      <h3><ImQuotesLeft /> Whispering Jasmine is an enchanting fragrance that captures 
                    the essence of a blooming jasmine garden at dusk. As you inhale its delicate aroma, 
                    you are transported to a serene oasis where the air is filled with a sense of tranquility 
                    and floral elegance.</h3>
                     </div>
                  </div>
          
                <div class="col-md-4 sheet345">
                  <div class="sheet346">
                    <h2>Recent Articles</h2>
                  </div>
          
                  <div class="sheet347">
                    <img src={aromatic}/>
                    <div class="sheet348">
                    <span>Article</span>
                    <h4>Aromatic Anonymous</h4>
                    <p>We understand that fragrances are subjective. So break the seal, 
                    open the cap, and try the perfume. If you do not absolutely love it, we will</p>
                    <a href='/aromatic' class="btn btn119">
                    Read More <IoIosArrowRoundForward />
                    </a>
                    <h6>November 16 , 2023</h6>
                    </div>
                    </div>
          
                      <div class="sheet349">
                        <img src={diaries}/>
                      <div class="sheet350">
                        <span>Article</span>
                        <h4>The perfume Diaries</h4>
                        <p>Fragrance microcapsule pigment is an encapsulated fragrance produced by 
                        micro-encapsulation technology and can be applied in textile finishing.. </p>
                        <a href='/diaries' class="btn btn120">
                        Read More <IoIosArrowRoundForward />
                        </a>
                        <h6>November 16 , 2023</h6>
                      </div>
                      </div>
          
                      <div class="sheet351">
                        <h4>Categories</h4>
                        <a href='#' class="btn btn121">
                        Article
                        </a>
                      </div>
                      
          
          <div class="sheet352">
           <form class="form4">
            <h2>Leave Comment</h2>
                <input type="name" class="sheet353" placeholder='Name'/>
          
                <input type="email" class="sheet354" placeholder='Email'/>
          
                <input type="message" class="sheet355" placeholder='Message'/>
          
                <a class="btn btn122" href='#'>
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

export default Sentimental