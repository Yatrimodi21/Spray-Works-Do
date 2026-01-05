import React from 'react'
import Header from './Header'
import './Blog.css'
import { IoIosArrowRoundForward } from "react-icons/io";
import aromatic from '../assets/aromatic.webp';
import diaries from '../assets/diaries.webp';
import sentimental from '../assets/sentimental.webp';
import scent from '../assets/scent.webp';
import haven from '../assets/haven.webp';
import Footer from './Footer';

function Blog() {
  return (
    <>
    <Header/>

    <div class="container sheet238">
        <div class="sheet239">
            <h1>News</h1>
        </div>
    </div>

    <div class="container sheet240">
        <div class="row sheet241">
            <div class="col-md-3 sheet242">
                <div class="sheet243">
                    <img src={aromatic}/>
                    <div class="sheet244">
                    <span>Article</span>
                    <h4>Aromatic Anonymous</h4>
                    <p>We understand that fragrances are subjective. So break the seal, 
                    open the cap, and try the perfume. If you do not absolutely love it, we will</p>
                    <a href='/aromatic' class="btn btn94">
                    Read More <IoIosArrowRoundForward />
                    </a>
                    <h6>November 16 , 2023</h6>
                    </div>
                    </div>
            </div>

            <div class="col-md-3 sheet245">
                <div class="sheet246">
                    <img src={diaries}/>
                    <div class="sheet247">
                    <span>Article</span>
                    <h4>The perfume Diaries</h4>
                    <p>Fragrance microcapsule pigment is an encapsulated fragrance produced by 
                    micro-encapsulation technology and can be applied in textile finishing.. </p>
                    <a href='/diaries' class="btn btn95">
                    Read More <IoIosArrowRoundForward />
                    </a>
                    <h6>November 16 , 2023</h6>
                    </div>
                    </div>
            </div>

            <div class="col-md-3 sheet248">
                <div class="sheet249">
                    <img src={sentimental}/>
                    <div class="sheet250">
                    <span>Article</span>
                    <h4>Sentimental Surprise</h4>
                    <p>Aromatic microcapsule slowly releases a subtle fragrance, removing odor,
                    relieving stress, and offering emotional stability and</p>
                    <a href='/sentimental' class="btn btn96">
                    Read More <IoIosArrowRoundForward />
                    </a>
                    <h6>November 16 , 2023</h6>
                    </div>
                    </div>
            </div>

            <div class="col-md-3 sheet251">
                <div class="sheet252">
                    <img src={scent}/>
                    <div class="sheet253">
                    <span>Article</span>
                    <h4>The Scent Scribe</h4>
                    <p>Thermal resistance: If high temperature needs to be applied, 
                    less than 10 minutes at 230℃ is recommended. A prolonged </p>
                    <a href='/scent' class="btn btn97">
                    Read More <IoIosArrowRoundForward />
                    </a>
                    <h6>November 16 , 2023</h6>
                    </div>
                    </div>
            </div>

             <div class="col-md-3 sheet254">
                <div class="sheet255">
                    <img src={haven}/>
                    <div class="sheet256">
                    <span>Article</span>
                    <h4>The Scented Haven</h4>
                    <p>Our raw materials derived from nature delivered to us with love by 
                    the farmers and the distillers. And since we take a lot from them, we </p>
                    <a href='/haven' class="btn btn98">
                    Read More <IoIosArrowRoundForward />
                    </a>
                    <h6>November 16 , 2023</h6>
                    </div>
                    </div>
            </div>
        </div>
    </div>

    <Footer/>
    </>
  )
}

export default Blog