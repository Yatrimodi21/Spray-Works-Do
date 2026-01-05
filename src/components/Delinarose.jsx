import React, { useRef, useState } from 'react';
import './Delinarose.css'
import Header from './Header'
import delinarose from '../assets/delinarose.webp';
import delinarose2 from '../assets/delinarose2.webp';
import delinarose3 from '../assets/delinarose3.webp';
import delinarose4 from '../assets/delinarose4.webp';
import arabic from '../assets/arabic.webp';
import saphire from '../assets/saphire.webp';
import delina from '../assets/delina.webp';
import valaya from '../assets/valaya.webp';
import rose from '../assets/rose.webp';
import aboutimg2 from '../assets/aboutimg2.webp';
import testi1 from '../assets/testi1.avif';
import testi2 from '../assets/testi2.avif';
import perfume1 from '../assets/perfume1.webp';
import perfume2 from '../assets/perfume2.webp';
import perfume3 from '../assets/perfume3.webp';
import perfume4 from '../assets/perfume4.webp';
import perfume5 from '../assets/perfume5.webp';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs} from 'swiper/modules';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import 'swiper/css/pagination';
import { IoIosArrowRoundBack } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";
import { IoMdStar } from "react-icons/io";
import { GoPencil } from "react-icons/go";
import { PiScissors } from "react-icons/pi";
import { GoShareAndroid } from "react-icons/go";
import { IoBagOutline } from "react-icons/io5"; 
import { IoMdStarOutline } from "react-icons/io";
import { IoBagHandle } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { GoArrowSwitch } from "react-icons/go";
import { SlEye } from "react-icons/sl";
import { IoMdContact } from "react-icons/io";
import Footer from './Footer';

function Delinarose() {
     const [thumbsSwiper, setThumbsSwiper] = useState(null);
  return (
    <>
    <Header/>

    <div className="mainthumb">
            <div className="container-fluid log67">
                <div className="row log68">
                    <div className="col-md-6 log69">
            <div className="container-fluid log70">
         
    <div className='row log71'>
    
        <div className="col-md-9 log72">
              <Swiper
            
            spaceBetween={10}
            navigation={true}
            thumbs={{ swiper: thumbsSwiper }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper2"
          >
            <SwiperSlide>
              <img src={delinarose} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delinarose2} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delinarose3} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delinarose4} />
            </SwiperSlide>
    
          </Swiper>
          </div>
    
          <div className="col-md-3 log73">
          <Swiper
            onSwiper={setThumbsSwiper}
            direction="vertical"  
            spaceBetween={10}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={delinarose} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delinarose2} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delinarose3} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delinarose4} />
            </SwiperSlide>
    
          </Swiper>
          </div>
    </div>
            </div>
            </div>
    
    
    <div class="col-md-6 log74">
             <div class="log75">
                <a href='/' class="btn btn147">
                    <IoIosArrowRoundBack class="icon94"/> Back to Category
                </a>
                <a href='#' class="btn btn148">
                    <FaRegHeart class="icon95"/>
                </a>
            </div>
            <div class="log76">
                <a href='/' class="btn btn149">
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                </a>
                <a href='#' class="btn btn150">
                <GoPencil class="icon96"/> Write a Review
                </a>
            </div>
    
            <div class="log77">
                <h1>Delina La Rosee Eau De Parfum</h1>
                <p>Delina La Rosee Eau De Parfum is a luxurious fragrance crafted with an extraordinary 
                blend of roses, violets, and jasmine. Its delicate scent allows for a long-lasting 
                fragrance and an unforgettable experience. It is a perfect combination of floral and 
                musky elements, making it the ideal choice for any special occasion.</p>
            </div>
    
            
    <a class="btn btn151" data-bs-toggle="modal" data-bs-target="#exampleModal">
     <PiScissors/>  See size chart
    </a>
    
    
    <div class="modal fade" id="exampleModal" tabindex="1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Size Guiding</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <table>
                <tr>
                    <th>DEVICE</th>
                    <th>WHITE</th>
                    <th>BLACK</th>
                    <th>RED</th>
                    <th>GREEN</th>
                </tr>
    
                <tr>
                    <td>Chair</td>	
                        <td>14-14.5</td>	
                        <td>15-15.5</td>	
                        <td>16-16.5</td>	
                        <td>17-17.5</td>
                    
                </tr>
            </table>
          </div>
          {/* <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary">Save changes</button>
          </div> */}
        </div>
      </div>
    </div>
           
            <a href='#' class="btn btn152">
                <GoShareAndroid class="icon97"/> Share
            </a>
    
            <div class="log78">
                <p>$20.00 <span>$30.00</span></p>
            </div>
    
            <div class="log80"  >
                <p>Quantity</p>
            </div>
            
    </div>
    
    
    
            </div>
            </div>
            </div>
    
    
    <div class="container fort1">
            <div class="fort2">
                <h1>Recently Viewed Products</h1>
            </div>
            </div>
            
           <div class="container fort ">
            <div class="row fort3">
    
    <Swiper
            spaceBetween={8}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation]}
            
          >
            <SwiperSlide>
              <div class="col-md-2 fort4">
                    <a href='#' class="fort5">
                    <img src={arabic} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
            <SwiperSlide>
             <div class="col-md-2 fort6">
                    <a href='#' class="fort7">
                    <img src={saphire} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="col-md-2 fort8">
                    <a href='#' class="fort9">
                    <img src={delina} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
            <SwiperSlide>
               <div class="col-md-2 fort10">
                    <a href='#' class="fort11">
                    <img src={valaya} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="col-md-2 fort12">
                    <a href='#' class="fort13">
                    <img src={rose} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
    
          </Swiper>
    
               
    
    
            </div>
            </div>
    
            <div class="container fort14">
              <div class="row fort15">
                <div className="col-md-6 fort16">
                <span>Spray</span>
                <h1>Stellar Explorations</h1>
                <p>A space-themed setting is a vast expanse that beckons with its cosmic mysteries and 
                celestial wonders. It encapsulates the boundless universe, featuring celestial bodies, 
                interstellar phenomena, and the enigmatic depths of the cosmos.</p> 
                <a href='#' class="btn btn153">
                    Show More <IoBagOutline />
                </a>
                </div>
    
                <div className="col-md-6 fort17">
                    <img src={aboutimg2} />
                </div>
              </div>
            </div>
    
            <div className="container view1">
                <div className="row view2">
                    <div className="col-md-4 view3">
                        <div className="view4">
                            <IoMdStar />
                            <IoMdStar />
                            <IoMdStar />
                            <IoMdStar />
                            <IoMdStar /> 5.00 out of 5
                            <p>Based on 2 reviews</p>
                        </div>
                    </div>
    
                    <div class="col-md-4 view5">
                        <h5>Customer Reviews</h5>
                        <IoMdStar />
                        <IoMdStar />
                        <IoMdStar />
                        <IoMdStar />
                        <IoMdStar /> 
                        <div class="view6"></div>
                        <div class="view7">0</div>
    
                        <IoMdStar />
                        <IoMdStar />
                        <IoMdStar />
                        <IoMdStar />
                        <IoMdStarOutline /> 
                        <div class="view6"></div>
                        <div class="view7">0</div>
    
                        <IoMdStar />
                        <IoMdStar />
                        <IoMdStar />
                        <IoMdStarOutline />
                        <IoMdStarOutline /> 
                        <div class="view9"></div>
                        <div class="view8">2</div>
    
                        <IoMdStar />
                        <IoMdStar />
                        <IoMdStarOutline />
                        <IoMdStarOutline />
                        <IoMdStarOutline /> 
                        <div class="view6"></div>
                        <div class="view7">0</div>
    
                        <IoMdStar />
                        <IoMdStarOutline />
                        <IoMdStarOutline />
                        <IoMdStarOutline />
                        <IoMdStarOutline /> 
                        <div class="view6"></div>
                        <div class="view7">0</div>
                    </div>
    
            <div className="col-md-3 view10">
                      
    
            <button class="btn btn154" data-bs-toggle="collapse" data-bs-target="#reviewForm">
        Write a Review
      </button>
    
      <div class="collapse view11" id="reviewForm">
        <div class="card card-body view12">
          <h5>Write a Review</h5>
    
          <div class="view13">
            <p>Rate</p>
            <div class="view14"></div>
            <IoMdStarOutline />
            <IoMdStarOutline />
            <IoMdStarOutline />
            <IoMdStarOutline />
            <IoMdStarOutline />
          </div>
          <form>
            <div class="view15">
              <label for="review">Review a title</label>
              <textarea class="form-control" rows="1" placeholder="Give your review a title"></textarea>
            </div>
             <div class="view16">
              <label for="review">Review</label>
              <textarea class="form-control" rows="4" placeholder="Your Review"></textarea>
            </div>
            <div class="view17">
               <label for="name">Name</label>
              <input type="text" class="form-control" placeholder="Enter your name"/>
            </div>
            <div class="view18">
              <label for="email">Email</label>
              <input type="email" class="form-control" placeholder="Your Email"/>
            </div>
            
          </form>
          <p>How we use your data: We’ll only contact you about the review you left, and only if necessary. 
          By submitting your review, you agree to Judge.me’s terms, privacy and content policies.</p>
          <button type="submit" class="btn btn155">Submit Review</button>
        </div>
      </div>
      </div>
      </div>
      </div>
    
    
      <div className="container view19">
        <div class="view20">
          <IoMdStar />
          <IoMdStar />
          <IoMdStar />
          <IoMdStarOutline />
          <IoMdStarOutline />
        </div>
        <hr/>
        <div class="view21">
          <IoMdContact class="view22"/> jigar
        </div>
        <div class="view23">
        <h6>hrllo</h6>
        <p>vgjbgucjbjl</p>
        </div>
        <hr/>
    
         <div class="view20">
          <IoMdStar />
          <IoMdStar />
          <IoMdStar />
          <IoMdStarOutline />
          <IoMdStarOutline />
        </div>
        <hr/>
        <div class="view21">
          <IoMdContact class="view22"/> M.
        </div>
        <div class="view23">
            <h6>Nice..</h6>
        <p>Excellent Fragrance</p>
        </div>
        <hr/>
      </div>
    
            <div class="container fort18">
            <Swiper
            slidesPerView={2}
            spaceBetween={10}
            pagination={{
              clickable: true,
            }}
            modules={[Pagination]}
            className="mySwiper swipe"
          >
            <SwiperSlide>
            <div class="fort19">
             <div class="row fort20">
              <div class="col-md-3 fort21">
                <img src={testi1}/>
              </div>
              <div class="col-md-9 fort22">
                <div class="fort23">
                  <h4>Excellent!</h4>
                  </div>
                  <div class="fort24">
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStarOutline />
                    <span>4.5/5</span>
                    <p>from cooling systems in industrial machinery to lubrication processes
                       and the creation of various products. They are integral in the production of 
                       items ranging..</p>
                    <h5>Isabel Hanson,SEO Manager</h5>
                   </div>
             </div>
            </div>
            </div>
            </SwiperSlide>
            <SwiperSlide>
            <div class="fort25">
             <div class="row fort26">
              <div class="col-md-3 fort27">
                <img src={testi2}/>
              </div>
              <div class="col-md-9 fort28">
                <div class="fort29">
                  <h4>GreatProducts!</h4>
                  </div>
                  <div class="fort30">
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStarOutline />
                    <span>4.5/5</span>
                    <p>Sprays also facilitate cooling systems in industries dealing with
                      high-temperature processes, effectively dissipating heat through atomized droplets.</p>
                         <h5>Ewan Sharpe, Developer</h5>
                   </div>
             </div>
            </div>
            </div>
            </SwiperSlide>
    
            <SwiperSlide>
            <div class="fort31">
             <div class="row fort32">
              <div class="col-md-3 fort33">
                <img src={testi1}/>
              </div>
              <div class="col-md-9 fort34">
                <div class="fort35">
                  <h4>Greatsupport!</h4>
                  </div>
                  <div class="fort36">
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStar />
                    <IoMdStarOutline />
                    <span>4.5/5</span>
                    <p>Agriculture benefits significantly from sprays, 
                      employing them for the controlled distribution of pesticides, fertilizers, 
                      and herbicides.</p>
                    <h5>John Doe, client</h5>
                   </div>
             </div>
            </div>
            </div>
            </SwiperSlide>
            </Swiper>
          </div>
    
          <div class="container fort37">
          <h1>Transforming Surfaces with Spray Mastery</h1>
        </div>
    
        <Swiper
                slidesPerView={4.5}
                spaceBetween={70}
                pagination={{
                  clickable: true,
                }}
                modules={[Pagination]}
                className="mySwiper"
              >
                <SwiperSlide>
                  <div class="part11">
        
                    <div class="port1">
                      <span>20%</span>
                      <CiHeart class="icon5"/>
                      <GoArrowSwitch class="icon6"/>
                      <SlEye class="icon7"/>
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
                </SwiperSlide>
                <SwiperSlide>
                  <div class="part21">
        
                    <div class="port2">
                      <span>New</span>
                      <CiHeart class="icon8"/>
                      <GoArrowSwitch class="icon9"/>
                      <SlEye class="icon10"/>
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
                </SwiperSlide>
                <SwiperSlide>
                  <div class="part31">
        
                    <div class="port3">
                      <span>20%</span>
                      <CiHeart class="icon11"/>
                      <GoArrowSwitch class="icon12"/>
                      <SlEye class="icon13"/>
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
                </SwiperSlide>
                <SwiperSlide>
                  <div class="part41">
        
                    <div class="port4">
                      <span>20%</span>
                      <CiHeart class="icon14"/>
                      <GoArrowSwitch class="icon15"/>
                      <SlEye class="icon16"/>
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
                </SwiperSlide>
                <SwiperSlide>
                  <div class="part51">
        
                    <div class="port5">
                      <span>20%</span>
                      <CiHeart class="icon17"/>
                      <GoArrowSwitch class="icon18"/>
                      <SlEye class="icon19"/>
                    </div>
                    
                    <div class="part52">
                      <img src={perfume5}/>
                    </div>
                     <div class="part53">
                      <span>Rihanna</span>
                      <p>Althair Eau De Parfum</p>
                    </div>
                    <div class="row part54">
                      <div class="col-md-2 part55">
                        <p>weight:</p>
                      </div>
                      <div class="col-md-6 part56">
                         <div class='k'>
                    <select class="btn19">
                     <option>75ml</option>
                      <option>85ml</option>
                    </select>
                    </div>
                      </div>
                    </div>
                    <div class="part57">
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                    </div>
                    <div class="row part58">
                      <div class="col-md-3 part59">
                        <span>$20.00</span>
                      <p>$25.00</p>
                      </div>
                      <div class="col-md-8 part60">
                       <a href='#' class="btn btn20">
                        Add to Cart <IoBagHandle />
                       </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                
              </Swiper>
    
              <Footer/> 

    </>
  )
}

export default Delinarose