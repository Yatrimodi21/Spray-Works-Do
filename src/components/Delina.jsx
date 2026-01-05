import React, { useRef, useState } from 'react';
import './Delina.css'
import Header from './Header'
import delina2 from '../assets/delina2.webp';
import delina3 from '../assets/delina3.webp';
import delina4 from '../assets/delina4.webp';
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

function Delina() {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);
  return (
    <>
    <Header/>

    <div className="mainthumb">
            <div className="container-fluid del1">
                <div className="row del2log68">
                    <div className="col-md-6 del3">
            <div className="container-fluid del4">
         
    <div className='row del5'>
    
        <div className="col-md-9 del6">
              <Swiper
            
            spaceBetween={10}
            navigation={true}
            thumbs={{ swiper: thumbsSwiper }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper2"
          >
            <SwiperSlide>
              <img src={delina} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delina2} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delina3} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delina4} />
            </SwiperSlide>
    
          </Swiper>
          </div>
    
          <div className="col-md-3 del7">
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
              <img src={delina} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delina2} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delina3} />
            </SwiperSlide>
            <SwiperSlide>
              <img src={delina4} />
            </SwiperSlide>
    
          </Swiper>
          </div>
    </div>
            </div>
            </div>
    
    
    <div class="col-md-6 del8">
             <div class="del9">
                <a href='/' class="btn btn147">
                    <IoIosArrowRoundBack class="icon94"/> Back to Category
                </a>
                <a href='#' class="btn btn148">
                    <FaRegHeart class="icon95"/>
                </a>
            </div>
            <div class="del10">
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
    
            <div class="del11">
                <h1>Delina Eau De Parfum</h1>
                <p>Delina Eau De Parfum is a timeless scent that will linger all day. Its delicate 
                blend of floral notes creates a subtle, elegant fragrance that is perfect for any 
                occasion. The combination of rose, jasmine, orange blossom and musk give the perfume 
                a complex, alluring scent that will entice and captivate. Enjoy a touch of luxury with 
                Delina Eau De Parfum.</p>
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
    
            <div class="del12">
                <p>$20.00 <span>$30.00</span></p>
            </div>
    
            <div class="del13"  >
                <p>Quantity</p>
            </div>
            
    </div>
    
    
    
            </div>
            </div>
            </div>
    
    
    <div class="container del14">
            <div class="del15">
                <h1>Recently Viewed Products</h1>
            </div>
            </div>
            
           <div class="container del16">
            <div class="row del17">
    
    <Swiper
            spaceBetween={8}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation]}
            
          >
            <SwiperSlide>
              <div class="col-md-2 del18">
                    <a href='#' class="del19">
                    <img src={arabic} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
            <SwiperSlide>
             <div class="col-md-2 del20">
                    <a href='#' class="del21">
                    <img src={saphire} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="col-md-2 del22">
                    <a href='#' class="del23">
                    <img src={delina} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
            <SwiperSlide>
               <div class="col-md-2 del24">
                    <a href='#' class="del25">
                    <img src={valaya} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
            <SwiperSlide>
              <div class="col-md-2 del26">
                    <a href='#' class="del27">
                    <img src={rose} />
                    <h5>Cologne Arabic Air</h5>
                    <p>$20.00 <span>$30.00</span></p>
                    </a>
                </div>
            </SwiperSlide>
    
          </Swiper>
    
               
    
    
            </div>
            </div>
    
            <div class="container del28">
              <div class="row del29">
                <div className="col-md-6 del30">
                <span>Spray</span>
                <h1>Stellar Explorations</h1>
                <p>A space-themed setting is a vast expanse that beckons with its cosmic mysteries and 
                celestial wonders. It encapsulates the boundless universe, featuring celestial bodies, 
                interstellar phenomena, and the enigmatic depths of the cosmos.</p> 
                <a href='#' class="btn btn153">
                    Show More <IoBagOutline />
                </a>
                </div>
    
                <div className="col-md-6 del31">
                    <img src={aboutimg2} />
                </div>
              </div>
            </div>
    
            <div className="container del32">
                <div className="row del33">
                    <div className="col-md-6 del34">
                        <div className="del35">
                            <IoMdStarOutline />
                            <IoMdStarOutline />
                            <IoMdStarOutline />
                            <IoMdStarOutline />
                            <IoMdStarOutline />
                            <p>Be the first to write the reviews</p>
                        </div>
                    </div>
    
                    
    
            <div className="col-md-6 del36">
                      
    
            <button class="btn btn154" data-bs-toggle="collapse" data-bs-target="#reviewForm">
        Write a Review
      </button>
    
      <div class="collapse del37" id="reviewForm">
        <div class="card card-body del38">
          <h5>Write a Review</h5>
    
          <div class="del39">
            <p>Rate</p>
            <div class="del40"></div>
            <IoMdStarOutline />
            <IoMdStarOutline />
            <IoMdStarOutline />
            <IoMdStarOutline />
            <IoMdStarOutline />
          </div>
          <form>
            <div class="del41">
              <label for="review">Review a title</label>
              <textarea class="form-control" rows="1" placeholder="Give your review a title"></textarea>
            </div>
             <div class="del42">
              <label for="review">Review</label>
              <textarea class="form-control" rows="4" placeholder="Your Review"></textarea>
            </div>
            <div class="del43">
               <label for="name">Name</label>
              <input type="text" class="form-control" placeholder="Enter your name"/>
            </div>
            <div class="del44">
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
    
    
      
    
            <div class="container del45">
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
            <div class="del46">
             <div class="row del47">
              <div class="col-md-3 del48">
                <img src={testi1}/>
              </div>
              <div class="col-md-9 del49">
                <div class="del50">
                  <h4>Excellent!</h4>
                  </div>
                  <div class="del51">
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
            <div class="del52">
             <div class="row del53">
              <div class="col-md-3 del54">
                <img src={testi2}/>
              </div>
              <div class="col-md-9 del55">
                <div class="del56">
                  <h4>GreatProducts!</h4>
                  </div>
                  <div class="del57">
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
            <div class="del58">
             <div class="row del59">
              <div class="col-md-3 del60">
                <img src={testi1}/>
              </div>
              <div class="col-md-9 del61">
                <div class="del62">
                  <h4>Greatsupport!</h4>
                  </div>
                  <div class="del63">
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
    
          <div class="container del64">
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
                  <div class="del65">
        
                    <div class="del66">
                      <span>20%</span>
                      <CiHeart class="icon5"/>
                      <GoArrowSwitch class="icon6"/>
                      <SlEye class="icon7"/>
                    </div>
                    
                    <div class="del67">
                      <img src={perfume1}/>
                    </div>
                     <div class="del68">
                      <span>Rihanna</span>
                      <p>Pegasus Eau De Parfum</p>
                    </div>
                    <div class="row del69">
                      <div class="col-md-2 del70">
                        <p>weight:</p>
                      </div>
                      <div class="col-md-6 del71">
                         <div class='g'>
                    <select class="btn11">
                     <option>60ml</option>
                      <option>50ml</option>
                    </select>
                    </div>
                      </div>
                    </div>
                    <div class="del72">
                      <IoMdStar />
                      <IoMdStar />
                      <IoMdStar />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                    </div>
                    <div class="row del73">
                      <div class="col-md-3 del74">
                        <span>$20.00</span>
                      <p>$25.00</p>
                      </div>
                      <div class="col-md-8 del75">
                       <a href='#' class="btn btn12">
                        Add to Cart <IoBagHandle />
                       </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div class="del76">
        
                    <div class="del77">
                      <span>New</span>
                      <CiHeart class="icon8"/>
                      <GoArrowSwitch class="icon9"/>
                      <SlEye class="icon10"/>
                    </div>
                    
                    <div class="del78">
                      <img src={perfume2}/>
                    </div>
                     <div class="del79">
                      <span>Rihanna</span>
                      <p>Herod Eau De Parfum</p>
                    </div>
                    <div class="row del80">
                      <div class="col-md-2 del81">
                        <p>weight:</p>
                      </div>
                      <div class="col-md-6 del82">
                         <div class='h'>
                    <select class="btn13">
                     <option>80ml</option>
                      <option>100ml</option>
                    </select>
                    </div>
                      </div>
                    </div>
                    <div class="del83">
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                    </div>
                    <div class="row del84">
                      <div class="col-md-3 del85">
                        <span>$10.00</span>
                      </div>
                      <div class="col-md-8 del86">
                       <a href='#' class="btn btn14">
                        Add to Cart <IoBagHandle />
                       </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div class="del87">
        
                    <div class="del88">
                      <span>20%</span>
                      <CiHeart class="icon11"/>
                      <GoArrowSwitch class="icon12"/>
                      <SlEye class="icon13"/>
                    </div>
                    
                    <div class="del89">
                      <img src={perfume3}/>
                    </div>
                     <div class="del90">
                      <span>Rihanna</span>
                      <p>Greenley Eau De Parfum</p>
                    </div>
                    <div class="row del91">
                      <div class="col-md-2 del92">
                        <p>weight:</p>
                      </div>
                      <div class="col-md-6 del93">
                         <div class='i'>
                    <select class="btn15">
                     <option>50ml</option>
                      <option>75ml</option>
                    </select>
                    </div>
                      </div>
                    </div>
                    <div class="del94">
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                    </div>
                    <div class="row del95">
                      <div class="col-md-3 del96">
                        <span>$20.00</span>
                      <p>$25.00</p>
                      </div>
                      <div class="col-md-8 del97">
                       <a href='#' class="btn btn16">
                        Add to Cart <IoBagHandle />
                       </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div class="del98">
        
                    <div class="del99">
                      <span>20%</span>
                      <CiHeart class="icon14"/>
                      <GoArrowSwitch class="icon15"/>
                      <SlEye class="icon16"/>
                    </div>
                    
                    <div class="del100">
                      <img src={perfume4}/>
                    </div>
                     <div class="del101">
                      <span>Rihanna</span>
                      <p>Carlisle  Eau De Parfum</p>
                    </div>
                    <div class="row del102">
                      <div class="col-md-2 del103">
                        <p>weight:</p>
                      </div>
                      <div class="col-md-6 del104">
                         <div class='j'>
                    <select class="btn17">
                     <option>60ml</option>
                      <option>75ml</option>
                    </select>
                    </div>
                      </div>
                    </div>
                    <div class="del105">
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                       <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                    </div>
                    <div class="row del106">
                      <div class="col-md-3 del107">
                        <span>$25.00</span>
                      </div>
                      <div class="col-md-8 del108">
                       <a href='#' class="btn btn18">
                        Add to Cart <IoBagHandle />
                       </a>
                      </div>
                    </div>
        
        
        
        
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div class="del109">
        
                    <div class="del110">
                      <span>20%</span>
                      <CiHeart class="icon17"/>
                      <GoArrowSwitch class="icon18"/>
                      <SlEye class="icon19"/>
                    </div>
                    
                    <div class="del111">
                      <img src={perfume5}/>
                    </div>
                     <div class="del112">
                      <span>Rihanna</span>
                      <p>Althair Eau De Parfum</p>
                    </div>
                    <div class="row del113">
                      <div class="col-md-2 del114">
                        <p>weight:</p>
                      </div>
                      <div class="col-md-6 del115">
                         <div class='k'>
                    <select class="btn19">
                     <option>75ml</option>
                      <option>85ml</option>
                    </select>
                    </div>
                      </div>
                    </div>
                    <div class="del116">
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                      <IoMdStarOutline />
                    </div>
                    <div class="row del117">
                      <div class="col-md-3 del118">
                        <span>$20.00</span>
                      <p>$25.00</p>
                      </div>
                      <div class="col-md-8 del119">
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

export default Delina