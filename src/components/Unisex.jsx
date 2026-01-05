import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import './Unisex.css'
import Header from './Header'
import { IoIosArrowRoundBack } from "react-icons/io";
import { IoMdStar } from "react-icons/io";
import { IoMdStarOutline } from "react-icons/io";
import { CiHeart } from "react-icons/ci";
import { GoArrowSwitch } from "react-icons/go";
import { SlEye } from "react-icons/sl";
import { IoBagHandle } from "react-icons/io5";
import perfume1 from '../assets/perfume1.webp';
import perfume2 from '../assets/perfume2.webp';
import perfume3 from '../assets/perfume3.webp';
import perfume4 from '../assets/perfume4.webp';
import perfume16 from '../assets/perfume16.webp';
import perfume17 from '../assets/perfume17.webp';
import perfume18 from '../assets/perfume18.webp';
import perfume19 from '../assets/perfume19.webp';
import perfume20 from '../assets/perfume20.webp';
import Footer from './Footer';

function Unisex() {
  return (
    <>
    <Header/>
    <div class="container-fluid sign1">
             <div class="container sign2">
               <div class="sign3">
                 <a href='/' class="btn btn99">
                    <IoIosArrowRoundBack class="icon81"/>Back to Return
                 </a>
               </div>
       
               <div class="sign4">
                 <h1>Unisex Perfume</h1>
               </div>
       
             </div>
           </div>

           <div className="container sign5">
            <div className="row sign6">
                <div className="col-md-3 sign7">
                    <h4>Filters</h4>
      <hr/>
      <h6>Availability</h6>
      <div class="sign8"><input type="checkbox"/> In stock (5)</div>
      <div class="sign9"><input type="checkbox"/> Out of stock (1)</div>
      <hr/>
      <h6>Price</h6>
      <p>The highest price is $25.00</p>
      <div class="d-flex gap-2 sign10">
        <input type="number" class="form-control" placeholder="Min"/>
        <input type="number" class="form-control" placeholder="Max"/>
      </div>
      <hr/>

      <div class="filter-section sign11">
        <div class="filter-header sign12">MORE FILTERS </div>
        
        <div><input type="checkbox"/> Scent (5)</div>
      </div>
      <hr/>

      <div class="filter-section sign14">
        <div class="filter-header sign15">BRAND </div>
      
        <div><input type="checkbox"/> Rihanna (5)</div>
      </div>
      <hr/>

      <div class="filter-section sign17">
        <div class="filter-header sign18">WEIGHT </div>
       
        <div><input type="checkbox"/> 50ml (2)</div>
        <div><input type="checkbox"/> 60ml (2)</div>
        <div><input type="checkbox"/> 75ml (3)</div>
        <div><input type="checkbox"/> 80ml (1)</div>
        <div><input type="checkbox"/> 85ml (1)</div>
      </div>
      <hr/>

      <div class="filter-section sign20">
        <div class="filter-header sign21">CUSTOM_LABEL</div>
        <div><input type="checkbox"/> New (3)</div>
      </div>
    
                </div>
                <div class="col-md-9 sign23">
      <div class="d-flex justify-content-between align-items-center mb-3 sign24">
        <h5>Signature Perfumes</h5>
        <select class="form-select w-auto sign25">
          <option>Best selling</option>
          <option>Featured</option>
          <option>Best Selling</option>
          <option>Alphabetically A-Z</option>
          <option>Alphabetically Z-A</option>
          <option>Price low to high</option>
          <option>Price high to low</option>
          <option>Date, old to new</option>
          <option>Date, new to old</option>
        </select>
      </div>
      <hr/>
 

            <div className="row sign26">
            <div className="col-md-4 sign27">
                <div class="part11">
      
                  <div class="port1">
                    <span>20%</span>
                     <CiHeart class="ico1"/>
                                       <GoArrowSwitch class="ico2"/>
                                       <SlEye class="ico3"/>
                  </div>
                  
                  <div class="part12">
                    <img src={perfume1}/>
                  </div>
                   <div class="part13">
                    <span>Rihanna</span>
                    <p>Pegasus Eau De Parfum</p>
                  </div>
                  <div class="row part14">
                    <div class="col-md-2 part15">
                      <p>weight:</p>
                    </div>
                    <div class="col-md-6 part16">
                       <div class='g'>
                  <select class="btn11">
                   <option>60ml</option>
                    <option>50ml</option>
                  </select>
                  </div>
                    </div>
                  </div>
                  <div class="part17">
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStarOutline />
                    <IoMdStarOutline />
                  </div>
                  <div class="row part18">
                    <div class="col-md-3 part19">
                      <span>$20.00</span>
                    <p>$25.00</p>
                    </div>
                    <div class="col-md-8 part20">
                     <a href='#' class="btn btn12">
                      Add to Cart <IoBagHandle />
                     </a>
                    </div>
                  </div>
                </div>
                </div>

                <div className="col-md-4 sign28">
                    <div class="part21">
                    
                                <div class="port2">
                                  <span>New</span>
                                   <CiHeart class="ico4"/>
                                                     <GoArrowSwitch class="ico5"/>
                                                     <SlEye class="ico6"/>
                                </div>
                                
                                <div class="part22">
                                  <img src={perfume2}/>
                                </div>
                                 <div class="part23">
                                  <span>Rihanna</span>
                                  <p>Herod Eau De Parfum</p>
                                </div>
                                <div class="row part24">
                                  <div class="col-md-2 part25">
                                    <p>weight:</p>
                                  </div>
                                  <div class="col-md-6 part26">
                                     <div class='h'>
                                <select class="btn13">
                                 <option>80ml</option>
                                  <option>100ml</option>
                                </select>
                                </div>
                                  </div>
                                </div>
                                <div class="part27">
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                </div>
                                <div class="row part28">
                                  <div class="col-md-3 part29">
                                    <span>$10.00</span>
                                  </div>
                                  <div class="col-md-8 part30">
                                   <a href='#' class="btn btn14">
                                    Add to Cart <IoBagHandle />
                                   </a>
                                  </div>
                                </div>
                    
                    
                    
                    
                              </div>
                </div>


                <div className="col-md-4 sign29">
                              <div class="part31">
                    
                                <div class="port3">
                                  <span>20%</span>
                                  <CiHeart class="ico7"/>
                                                     <GoArrowSwitch class="ico8"/>
                                                     <SlEye class="ico9"/>
                                </div>
                                
                                <div class="part32">
                                  <img src={perfume3}/>
                                </div>
                                 <div class="part33">
                                  <span>Rihanna</span>
                                  <p>Greenley Eau De Parfum</p>
                                </div>
                                <div class="row part34">
                                  <div class="col-md-2 part35">
                                    <p>weight:</p>
                                  </div>
                                  <div class="col-md-6 part36">
                                     <div class='i'>
                                <select class="btn15">
                                 <option>50ml</option>
                                  <option>75ml</option>
                                </select>
                                </div>
                                  </div>
                                </div>
                                <div class="part37">
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                </div>
                                <div class="row part38">
                                  <div class="col-md-3 part39">
                                    <span>$20.00</span>
                                  <p>$25.00</p>
                                  </div>
                                  <div class="col-md-8 part40">
                                   <a href='#' class="btn btn16">
                                    Add to Cart <IoBagHandle />
                                   </a>
                                  </div>
                                </div>
                              </div>    
                </div>

                <div className="col-md-4 sign30">
                    <div class="part41">
                    
                                <div class="port4">
                                  <span>20%</span>
                                  <CiHeart class="ico10"/>
                                                     <GoArrowSwitch class="ico11"/>
                                                     <SlEye class="ico12"/>
                                </div>
                                
                                <div class="part42">
                                  <img src={perfume4}/>
                                </div>
                                 <div class="part43">
                                  <span>Rihanna</span>
                                  <p>Carlisle  Eau De Parfum</p>
                                </div>
                                <div class="row part44">
                                  <div class="col-md-2 part45">
                                    <p>weight:</p>
                                  </div>
                                  <div class="col-md-6 part46">
                                     <div class='j'>
                                <select class="btn17">
                                 <option>60ml</option>
                                  <option>75ml</option>
                                </select>
                                </div>
                                  </div>
                                </div>
                                <div class="part47">
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                   <IoMdStarOutline />
                                  <IoMdStarOutline />
                                  <IoMdStarOutline />
                                </div>
                                <div class="row part48">
                                  <div class="col-md-3 part49">
                                    <span>$25.00</span>
                                  </div>
                                  <div class="col-md-8 part50">
                                   <a href='#' class="btn btn18">
                                    Add to Cart <IoBagHandle />
                                   </a>
                                  </div>
                                </div>
                              </div>
                </div>
                </div>
            </div>
           </div>
           </div>

           <div className="container sign31">
            <h1>Transforming Surfaces with Spray Mastery</h1>
           </div>

           <div className="container sign32">
            <Swiper
        slidesPerView={4}
        spaceBetween={50}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div class="part171">

            <div class="port16">
              <span>50%</span>
              <CiHeart class="icon51"/>
              <GoArrowSwitch class="icon52"/>
              <SlEye class="icon53"/>
            </div>
            
            <div class="part172">
              <img src={perfume16}/>
            </div>
             <div class="part173">
              <span>Rihanna</span>
              <p>Velvet Oud Eau De Parf..</p>
            </div>
            <div class="row part174">
              <div class="col-md-2 part175">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part176">
                 <div class='v'>
            <select class="btn45">
             <option>60ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part177">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part178">
              <div class="col-md-3 part179">
                <span>$20.00</span>
              <p>$30.00</p>
              </div>
              <div class="col-md-8 part180">
               <a href='#' class="btn btn46">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part181">

            <div class="port17">
              <span>50%</span>
              <CiHeart class="icon54"/>
              <GoArrowSwitch class="icon55"/>
              <SlEye class="icon56"/>
            </div>
            
            <div class="part182">
              <img src={perfume17}/>
            </div>
             <div class="part183">
              <span>Rihanna</span>
              <p>Royal Musk Eau De Parf..</p>
            </div>
            <div class="row part184">
              <div class="col-md-2 part185">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part186">
                 <div class='w'>
            <select class="btn47">
             <option>80ml</option>
             <option>60ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part187">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part188">
              <div class="col-md-3 part189">
                <span>$20.00</span>
              </div>
              <div class="col-md-8 part190">
               <a href='#' class="btn btn48">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

         <SwiperSlide>
          <div class="part191">

            <div class="port18">
              <span>20%</span>
              <CiHeart class="icon57"/>
              <GoArrowSwitch class="icon58"/>
              <SlEye class="icon59"/>
            </div>
            
            <div class="part192">
              <img src={perfume18}/>
            </div>
             <div class="part193">
              <span>Rihanna</span>
              <p>Nuit Intense Eau De Parf..</p>
            </div>
            <div class="row part194">
              <div class="col-md-2 part195">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part196">
                 <div class='x'>
            <select class="btn49">
             <option>80ml</option>
             <option>65ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part197">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part198">
              <div class="col-md-3 part199">
                <span>$20.00</span>
                <p>$25.00</p>
              </div>
              <div class="col-md-8 part200">
               <a href='#' class="btn btn50">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part201">

            <div class="port19">
              <span>20%</span>
              <CiHeart class="icon60"/>
              <GoArrowSwitch class="icon61"/>
              <SlEye class="icon62"/>
            </div>
            
            <div class="part202">
              <img src={perfume19}/>
            </div>
             <div class="part203">
              <span>Rihanna</span>
              <p>Fusion Aqua Eau De Parf..</p>
            </div>
            <div class="row part204">
              <div class="col-md-2 part205">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part206">
                 <div class='y'>
            <select class="btn51">
             <option>60ml</option>
             <option>70ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part207">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part208">
              <div class="col-md-3 part209">
                <span>$20.00</span>
                <p>$25.00</p>
              </div>
              <div class="col-md-8 part210">
               <a href='#' class="btn btn52">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part211">

            <div class="port20">
              <span>20%</span>
              <CiHeart class="icon63"/>
              <GoArrowSwitch class="icon64"/>
              <SlEye class="icon65"/>
            </div>
            
            <div class="part212">
              <img src={perfume20}/>
            </div>
             <div class="part213">
              <span>Rihanna</span>
              <p>Fleur Eau De Parf..</p>
            </div>
            <div class="row part214">
              <div class="col-md-2 part215">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part216">
                 <div class='z'>
            <select class="btn53">
             <option>50ml</option>
             <option>70ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part217">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part218">
              <div class="col-md-3 part219">
                <span>$32.00</span>
              </div>
              <div class="col-md-8 part220">
               <a href='#' class="btn btn54">
               Sold Out <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>
         </Swiper>
           </div>

           <Footer/>
    </>
  )
}

export default Unisex