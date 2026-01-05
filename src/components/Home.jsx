import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';


// import required modules
import { Navigation, Pagination } from 'swiper/modules';

// import required modules

import './Home.css';
import spray1 from '../assets/spray1.webp';
import perfume1 from '../assets/perfume1.webp';
import perfume2 from '../assets/perfume2.webp';
import perfume3 from '../assets/perfume3.webp';
import perfume4 from '../assets/perfume4.webp';
import perfume5 from '../assets/perfume5.webp';
import perfume6 from '../assets/perfume6.webp';
import perfume7 from '../assets/perfume7.webp';
import perfume8 from '../assets/perfume8.webp';
import perfume9 from '../assets/perfume9.webp';
import perfume10 from '../assets/perfume10.webp';
import perfume11 from '../assets/perfume11.webp';
import perfume12 from '../assets/perfume12.webp';
import perfume13 from '../assets/perfume13.webp';
import perfume14 from '../assets/perfume14.webp';
import perfume15 from '../assets/perfume15.webp';
import perfume16 from '../assets/perfume16.webp';
import perfume17 from '../assets/perfume17.webp';
import perfume18 from '../assets/perfume18.webp';
import perfume19 from '../assets/perfume19.webp';
import perfume20 from '../assets/perfume20.webp';
import aromatic from '../assets/aromatic.webp';
import diaries from '../assets/diaries.webp';
import sentimental from '../assets/sentimental.webp';
import scent from '../assets/scent.webp';
import haven from '../assets/haven.webp';
import testi1 from '../assets/testi1.avif';
import testi2 from '../assets/testi2.avif';
import perfumearrow from '../assets/perfumearrow.webp';
import { IoBagHandle } from "react-icons/io5";
import { FiPlayCircle } from "react-icons/fi";
import { IoGiftOutline } from "react-icons/io5";
import { LuBadgePercent } from "react-icons/lu";
import { FaLuggageCart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { GoArrowSwitch } from "react-icons/go";
import { SlEye } from "react-icons/sl";
import { IoMdStar } from "react-icons/io";
import { IoMdStarOutline } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import Header from './Header';
import Footer from './Footer';





function Home() {
  return (
    <>
<Header/>




    <div class="main">
      <div class="container main1">
        <div class="row main2">
          <div class="col-md-6 main3">

            <div class="main4">
              <span>Spray</span>
              <h1>The World of Spray Techniques</h1>
              <p>The art of spray painting encapsulates an explosion of 
                colors and creativity. With a swift movement, aerosol cans release a 
                fine mist that transforms ordinary surfaces into vibrant masterpieces.</p>
            </div>

           <div class="main5">
             <a class="btn btn6" href='/products'>
            Check more products <IoBagHandle />
             </a>
             <a class="btn btn7" href='#'>
           <FiPlayCircle class="icon" /> Play video
             </a>
           </div>

           <div class="row main6">

            <div class="col-md-4 main7">
              <IoGiftOutline class="icon1"/>            
                <div class="main8">
                  <p>Finished products</p>
                  <span>products and gift wrapping</span>
                </div>
            </div>

            <div class="col-md-4 main9">
              <LuBadgePercent class="icon2"/>
                <div class="main10">
                 <p>Large and Frequent</p>
                 <span>promotions with numerous discounts</span>
                </div>
            </div>

            <div class="col-md-4 main11">
              <FaLuggageCart class="icon3"/>
               <div class="main12">
                <p>Free shipping</p>
                <span>on any order from $ 150</span>
               </div>
             </div>

           </div>
          </div>

          <div class="col-md-6 main13">
             
          </div>

        </div>
      </div>

    </div>

    <div class="part1">
      <div class="container part2">
        <div class="row part3">
          <div class="col-md-6 part4">

             <div class="part5">
              <span>Spray</span>
              <h1>The Science Behind Spray Dynamics</h1>
              <p>In agriculture, the use of spraying technology revolutionizes crop management. 
                Farmers employ specialized equipment to disperse pesticides, 
                fertilizers, or herbicides across fields.</p>
            </div>
            <div class="part6">
             <a class="btn btn8" href='/unisex'>
              Unisex Scent <IoBagHandle />
             </a>
             <a class="btn btn9" href='/signature'>
            Diamond Scent <IoBagHandle />
             </a>
           </div>

          </div>

          <div class="col-md-5 part7">
            <div class="part8">
              <img src={spray1} alt=''/>
            </div>
            <div class="part9">
              <p>This precise application method ensures targeted coverage, 
                safeguarding crops from pests, promoting growth, 
                and maximizing yields.</p>
                 
          <a class="btn btn10" href='#'>
            Show More
          </a>
        </div>
            </div>
          </div>
        </div>
      </div>

    <div class="part10">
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

      <div class="part61">
        <div class="part62">
          <span>spray</span>
          <h1>The Science and Art of Sprays</h1>
          <p>Sprays, in their essence,
             are a versatile form of dispersing liquid, gas,
              or fine particles in the atmosphere or onto a surface.</p>
              <a class="btn btn21" href='#'>
           <FiPlayCircle class="icon20" /> Play video
             </a>
             </div>
      </div>


      <div class="container part63">
        <div class="row part64">
          <div class="col-md-4 part65">
           <h1>Exploring the Versatility of Sprays</h1>
          </div>
          <div class="col-md-8 part66">
           <nav>
  <div class="nav nav-tabs" id="nav-tab" role="tablist">
    <button class="nav-link active btn22" id="nav-fragrance-tab" data-bs-toggle="tab" data-bs-target="#nav-fragrance" type="button" role="tab" aria-controls="nav-fragrance" aria-selected="true">Fragrance</button>
    <button class="nav-link btn23" id="nav-unisex-tab" data-bs-toggle="tab" data-bs-target="#nav-unisex" type="button" role="tab" aria-controls="nav-unisex" aria-selected="false">Unisex Perfumes</button>
    <button class="nav-link btn24" id="nav-solid-tab" data-bs-toggle="tab" data-bs-target="#nav-solid" type="button" role="tab" aria-controls="nav-solid" aria-selected="false">Solid Perfumes</button>
  </div>
</nav>
 </div>
<div class="tab-content" id="nav-tabContent">
  <div class="tab-pane fade show active part67" id="nav-fragrance" role="tabpanel" aria-labelledby="nav-fragrance-tab" tabindex="0">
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
          <div class="part71">

            <div class="port6">
              <span>20%</span>
              <CiHeart class="icon21"/>
              <GoArrowSwitch class="icon22"/>
              <SlEye class="icon23"/>
            </div>
            
            <div class="part72">
              <img src={perfume6}/>
            </div>
             <div class="part73">
              <span>Swiss</span>
              <p>Oriana Eau De Parfum</p>
            </div>
            <div class="row part74">
              <div class="col-md-2 part75">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part76">
                 <div class='l'>
            <select class="btn25">
             <option>90ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part77">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part78">
              <div class="col-md-3 part79">
                <span>$20.00</span>
              <p>$25.00</p>
              </div>
              <div class="col-md-8 part80">
               <a href='#' class="btn btn26">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

         <SwiperSlide>
          <div class="part81">

            <div class="port7">
              <span>20%</span>
              <CiHeart class="icon24"/>
              <GoArrowSwitch class="icon25"/>
              <SlEye class="icon26"/>
            </div>
            
            <div class="part82">
              <img src={perfume7}/>
            </div>
             <div class="part83">
              <span>Swiss</span>
              <p>Delina La Rosee Eau D..</p>
            </div>
            <div class="row part84">
              <div class="col-md-2 part85">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part86">
                 <div class='m'>
            <select class="btn27">
             <option>60ml</option>
             <option>50ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part87">
              <IoMdStar />
              <IoMdStar />
              <IoMdStar />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part88">
              <div class="col-md-3 part89">
                <span>$20.00</span>
              <p>$25.00</p>
              </div>
              <div class="col-md-8 part90">
               <a href='#' class="btn btn28">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>
        </SwiperSlide>

         <SwiperSlide>
          <div class="part91">

            <div class="port8">
              <span>20%</span>
              <CiHeart class="icon27"/>
              <GoArrowSwitch class="icon28"/>
              <SlEye class="icon29"/>
            </div>
            
            <div class="part92">
              <img src={perfume8}/>
            </div>
             <div class="part93">
              <span>Swiss</span>
              <p>Delina Eau De Parfum</p>
            </div>
            <div class="row part94">
              <div class="col-md-2 part95">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part96">
                 <div class='n'>
            <select class="btn29">
             <option>90ml</option>
             <option>50ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part97">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part98">
              <div class="col-md-3 part99">
                <span>$20.00</span>
              <p>$25.00</p>
              </div>
              <div class="col-md-8 part100">
               <a href='#' class="btn btn30">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

         <SwiperSlide>
          <div class="part101">

            <div class="port9">
              <span>33%</span>
              <CiHeart class="icon30"/>
              <GoArrowSwitch class="icon31"/>
              <SlEye class="icon32"/>
            </div>
            
            <div class="part102">
              <img src={perfume9}/>
            </div>
             <div class="part103">
              <span>Swiss</span>
              <p>Casalli Eau De Parfum</p>
            </div>
            <div class="row part104">
              <div class="col-md-2 part105">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part106">
                 <div class='o'>
            <select class="btn31">
             <option>60ml</option>
             <option>50ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part107">
              <IoMdStar />
              <IoMdStar />
              <IoMdStar />
              <IoMdStar />
              <IoMdStar />
            </div>
            <div class="row part108">
              <div class="col-md-3 part109">
                <span>$20.00</span>
              <p>$25.00</p>
              </div>
              <div class="col-md-8 part110">
               <a href='#' class="btn btn32">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

         <SwiperSlide>
          <div class="part111">

            <div class="port10">
              <span>20%</span>
              <CiHeart class="icon33"/>
              <GoArrowSwitch class="icon34"/>
              <SlEye class="icon35"/>
            </div>
            
            <div class="part112">
              <img src={perfume10}/>
            </div>
             <div class="part113">
              <span>Swiss</span>
              <p>Valaya Eau De Parfum</p>
            </div>
            <div class="row part114">
              <div class="col-md-2 part115">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part116">
                 <div class='p'>
            <select class="btn33">
             <option>60ml</option>
             <option>80ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part117">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part118">
              <div class="col-md-3 part119">
                <span>$20.00</span>
              </div>
              <div class="col-md-8 part120">
               <a href='#' class="btn btn34">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>
        </Swiper>
  </div>
  <div class="tab-pane fade" id="nav-unisex" role="tabpanel" aria-labelledby="nav-unisex-tab" tabindex="1">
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
          <div class="part121">

            <div class="port11">
              <span>50%</span>
              <CiHeart class="icon36"/>
              <GoArrowSwitch class="icon37"/>
              <SlEye class="icon38"/>
            </div>
            
            <div class="part122">
              <img src={perfume11}/>
            </div>
             <div class="part123">
              <span>Arabic</span>
              <p>Dolce&Gabbana Eau De..</p>
            </div>
            <div class="row part124">
              <div class="col-md-2 part125">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part126">
                 <div class='q'>
            <select class="btn35">
             <option>100ml</option>
             <option>150ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part127">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part128">
              <div class="col-md-3 part129">
                <span>$15.00</span>
              <p>$30.00</p>
              </div>
              <div class="col-md-8 part130">
               <a href='#' class="btn btn36">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part131">

            <div class="port12">
              <span>New</span>
              <CiHeart class="icon39"/>
              <GoArrowSwitch class="icon40"/>
              <SlEye class="icon41"/>
            </div>
            
            <div class="part132">
              <img src={perfume12}/>
            </div>
             <div class="part133">
              <span>Arabic</span>
              <p>Cologne To The Races</p>
            </div>
            <div class="row part134">
              <div class="col-md-2 part135">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part136">
                 <div class='r'>
            <select class="btn37">
             <option>75ml</option>
             <option>95ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part137">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part138">
              <div class="col-md-3 part139">
                <span>$20.00</span>
              </div>
              <div class="col-md-8 part140">
               <a href='#' class="btn btn38">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part141">

            <div class="port13">
              <span>50%</span>
              <CiHeart class="icon42"/>
              <GoArrowSwitch class="icon43"/>
              <SlEye class="icon44"/>
            </div>
            
            <div class="part142">
              <img src={perfume13}/>
            </div>
             <div class="part143">
              <span>Arabic</span>
              <p>Cologne Saphire Sea</p>
            </div>
            <div class="row part144">
              <div class="col-md-2 part145">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part146">
                 <div class='s'>
            <select class="btn39">
             <option>100ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part147">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part148">
              <div class="col-md-3 part149">
                <span>$20.00</span>
              <p>$25.00</p>
              </div>
              <div class="col-md-8 part150">
               <a href='#' class="btn btn40">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part151">

            <div class="port14">
              <span>50%</span>
              <CiHeart class="icon45"/>
              <GoArrowSwitch class="icon46"/>
              <SlEye class="icon47"/>
            </div>
            
            <div class="part152">
              <img src={perfume14}/>
            </div>
             <div class="part153">
              <span>Arabic</span>
              <p>Cologne Gripped Rose</p>
            </div>
            <div class="row part154">
              <div class="col-md-2 part155">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part156">
                 <div class='t'>
            <select class="btn41">
             <option>80ml</option>
             <option>60ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part157">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part158">
              <div class="col-md-3 part159">
                <span>$32.00</span>
              </div>
              <div class="col-md-8 part160">
               <a href='#' class="btn btn42">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part161">

            <div class="port15">
              <span>50%</span>
              <CiHeart class="icon48"/>
              <GoArrowSwitch class="icon49"/>
              <SlEye class="icon50"/>
            </div>
            
            <div class="part162">
              <img src={perfume15}/>
            </div>
             <div class="part163">
              <span>Arabic</span>
              <p>Cologne Arabic Air</p>
            </div>
            <div class="row part164">
              <div class="col-md-2 part165">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part166">
                 <div class='u'>
            <select class="btn43">
             <option>100ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part167">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part168">
              <div class="col-md-3 part169">
                <span>$20.00</span>
              <p>$25.00</p>
              </div>
              <div class="col-md-8 part170">
               <a href='#' class="btn btn44">
                Add to Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>
        </Swiper>
  </div>
  <div class="tab-pane fade" id="nav-solid" role="tabpanel" aria-labelledby="nav-solid-tab" tabindex="0">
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
</div>

     </div>
      </div>

      <div class="container sheet1">
        <div class="row sheet2">
          <div class="col-md-6   sheet3">
            <h1>Unisex</h1>
            <p>On an everyday level, 
              household products such as air fresheners, 
              cleaners, and personal care items often utilize spray</p>
             <a class="btn btn55" href='/products'>
            Check more products <IoIosArrowRoundForward />
             </a>  
          </div>

           <div class="col-md-5 sheet4">
            <Swiper
        slidesPerView={2}
        spaceBetween={20}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div class="sheet5">
          <h1>Men</h1>
            <p>In agriculture sprays are used to apply fertilizers,
              pesticides,and herbicides to crops ,ensuring higher yields and healthier plants</p>
              <a class="btn btn56" href='/mens'>
            Check more products <IoIosArrowRoundForward />
             </a>
             </div>
        </SwiperSlide>

        <SwiperSlide>
          <div class="sheet6">
          <h1>Trending</h1>
            <p>Additionally, In manufacturing sector, sprays are integral to cooling 
              systems lubrications processes ...</p>
              <a class="btn btn57" href='/'>
            Check more products <IoIosArrowRoundForward />
             </a>
             </div>
        </SwiperSlide>

        <SwiperSlide>
          <div class="sheet7">
          <h1>Solid Perfume</h1>
            <p>Oral sprays are used for localized medication delivery or to facilitate swallowing 
              in individual with...
            </p>
              <a class="btn btn58" href='/products'>
            Check more products <IoIosArrowRoundForward />
             </a>
             </div>
        </SwiperSlide>
        </Swiper>
           </div>
        </div>
      </div>

      <div class="container sheet8">
        <div class="row sheet9">
          <div class="col-md-6 sheet10">
            <h1>Unique perfumes for women and men</h1>
            <p>The applications of sprays span a wide spectrum, 
              catering to industrial, artistic, medicinal, and everyday needs.</p>
              <a class="btn btn59" href='/unisex'>
            Unisex
             </a>
             <a class="btn btn60" href='/men'>
            Men 
             </a>
             <div>
             <a class="btn btn61" href='/products'>
            Check more products <IoIosArrowRoundForward />
             </a>
             </div>
          </div>

           <div class="col-md-6 sheet11">
             <Swiper
        slidesPerView={2}
        spaceBetween={50}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div class="part221">

            <div class="port21">
              <span>20%</span>
              <CiHeart class="icon66"/>
              <GoArrowSwitch class="icon67"/>
              <SlEye class="icon68"/>
            </div>
            
            <div class="part222">
              <img src={perfume6}/>
            </div>
             <div class="part223">
              <span>Swiss</span>
              <p>Oriana Eau De Parfume</p>
            </div>
            <div class="row part224">
              <div class="col-md-2 part225">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part226">
                 <div class='z1'>
            <select class="btn62">
             <option>90ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part227">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part228">
              <div class="col-md-3 part229">
                <span>$20.00</span>
                <p>$25.00</p>
              </div>
              <div class="col-md-8 part230">
               <a href='#' class="btn btn63">
               Add To Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part231">

            <div class="port22">
              <span>20%</span>
              <CiHeart class="icon69"/>
              <GoArrowSwitch class="icon70"/>
              <SlEye class="icon71"/>
            </div>
            
            <div class="part232">
              <img src={perfume7}/>
            </div>
             <div class="part233">
              <span>Swiss</span>
              <p>Delina La Rosee Eau De..</p>
            </div>
            <div class="row part234">
              <div class="col-md-2 part235">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part236">
                 <div class='z2'>
            <select class="btn64">
             <option>60ml</option>
             <option>50ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part237">
               <IoMdStar />
              <IoMdStar />
              <IoMdStar />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part238">
              <div class="col-md-3 part239">
                <span>$20.00</span>
                <p>$25.00</p>
              </div>
              <div class="col-md-8 part240">
               <a href='#' class="btn btn65">
               Add To Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part241">

            <div class="port23">
              <span>20%</span>
              <CiHeart class="icon72"/>
              <GoArrowSwitch class="icon73"/>
              <SlEye class="icon74"/>
            </div>
            
            <div class="part242">
              <img src={perfume8}/>
            </div>
             <div class="part243">
              <span>Swiss</span>
              <p>Delina Eau De Parfume</p>
            </div>
            <div class="row part244">
              <div class="col-md-2 part245">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part246">
                 <div class='z3'>
            <select class="btn66">
             <option>90ml</option>
             <option>50ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part247">
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
              <IoMdStarOutline />
            </div>
            <div class="row part248">
              <div class="col-md-3 part249">
                <span>$20.00</span>
                <p>$25.00</p>
              </div>
              <div class="col-md-8 part250">
               <a href='#' class="btn btn67">
               Add To Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part251">

            <div class="port24">
              <span>33%</span>
              <CiHeart class="icon75"/>
              <GoArrowSwitch class="icon76"/>
              <SlEye class="icon77"/>
            </div>
            
            <div class="part252">
              <img src={perfume9}/>
            </div>
             <div class="part253">
              <span>Swiss</span>
              <p>Casalli Eau De Parfume</p>
            </div>
            <div class="row part254">
              <div class="col-md-2 part255">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part256">
                 <div class='z4'>
            <select class="btn68">
             <option>60ml</option>
             <option>50ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part257">
              <IoMdStar />
              <IoMdStar />
              <IoMdStar />
              <IoMdStar />
              <IoMdStar />
            </div>
            <div class="row part258">
              <div class="col-md-3 part259">
                <span>$20.00</span>
                <p>$30.00</p>
              </div>
              <div class="col-md-8 part260">
               <a href='#' class="btn btn69">
               Add To Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>

        </SwiperSlide>

        <SwiperSlide>
          <div class="part261">

            <div class="port25">
              <span>33%</span>
              <CiHeart class="icon78"/>
              <GoArrowSwitch class="icon79"/>
              <SlEye class="icon80"/>
            </div>
            
            <div class="part262">
              <img src={perfume10}/>
            </div>
             <div class="part263">
              <span>Swiss</span>
              <p>Valaya Eau De Parfum</p>
            </div>
            <div class="row part264">
              <div class="col-md-2 part265">
                <p>weight:</p>
              </div>
              <div class="col-md-6 part266">
                 <div class='z5'>
            <select class="btn70">
             <option>60ml</option>
             <option>80ml</option>
            </select>
            </div>
              </div>
            </div>
            <div class="part267">
             <IoMdStarOutline />
             <IoMdStarOutline />
             <IoMdStarOutline />
             <IoMdStarOutline />
             <IoMdStarOutline />
            </div>
            <div class="row part268">
              <div class="col-md-3 part269">
                <span>$20.00</span>
              </div>
              <div class="col-md-8 part270">
               <a href='#' class="btn btn71">
               Add To Cart <IoBagHandle />
               </a>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
           </div>
        </div>
      </div>

      <div class="container sheet12">
        <div class="row sheet13">
          <div class="col-md-4 sheet14">
            <h2>Power and Practically</h2>
            <h5>Manufacturing Processes</h5>
            <p>Sprays, in their multifaceted forms, 
              represent a diverse range of applications across industries,
               sciences, arts, and daily life.</p>
               <a href='/products' class="btn btn72">
               Check More Products <IoBagHandle />
               </a>
          </div>

           <div class="col-md-3 sheet15">
             <img src={perfumearrow}/>
           </div>
           
           <div class="col-md-4 sheet16">
            <h2>The Artistry of Atomization</h2>
            <h5>Diving into Spray</h5>
            <p>The Artistry of Atomization: Diving into Spray Techniques</p>
               <a href='/products' class="btn btn73">
               Check More Products <IoBagHandle />
               </a>
          </div>

        </div>
      </div>

      <div class="container sheet17">
        <div class="sheet18">
          <h1>Subscribe newsletter and</h1>
          <h2>get -20% off</h2>
          <p>Sprays play a crucial role in manufacturing, 
            from cooling systems in industrial machinery to lubrication processes and 
            the creation of various products.</p>
        </div>
        <div class="sheet19">
          <input type='email' placeholder='Enter Email Address' />
          <button type='submit' href='#' class="btn btn74"> <IoIosArrowRoundForward />
               </button>
        </div>
      </div>

      <div class="container sheet20">
        <div class="sheet21">
          <h1>Revolutionizing Innovation and Practicality</h1>
          <p>From creating backgrounds in mixed media artworks to achieving unique patterns in abstract paintings, 
            sprays offer a modern twist to artistic expression.</p>
        </div>
      </div>
      
      <div class="container sheet22">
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
            <div class="sheet25">
              <img src={diaries}/>
              <div class="sheet26">
              <span>Article</span>
              <h4>The perfume Diaries</h4>
              <p>Fragrance microcapsule pigment is an encapsulated fragrance produced by 
                micro-encapsulation technology and can be applied in textile finishing.. </p>
                <a href='#' class="btn btn75">
               Read More <IoIosArrowRoundForward />
               </a>
               <h6>November 16 , 2023</h6>
               </div>
            </div>
        </SwiperSlide>

         <SwiperSlide>
            <div class="sheet27">
              <img src={sentimental}/>
              <div class="sheet28">
              <span>Article</span>
              <h4>Sentimental Surprises</h4>
              <p>Aromatic microcapsule slowly releases a subtle fragrance, 
                removing odor, relieving stress, and offering emotional stability and..</p>
                <a href='/sentimental' class="btn btn76">
               Read More <IoIosArrowRoundForward />
               </a>
               <h6>November 16 , 2023</h6>
               </div>
            </div>
        </SwiperSlide>

        <SwiperSlide>
            <div class="sheet29">
              <img src={scent}/>
              <div class="sheet30">
              <span>Article</span>
              <h4>The Scent Scribe</h4>
              <p>Thermal resistance: If high temperature needs to be applied, 
                less than 10 minutes at 230℃ is recommended. A prolonged..</p>
                <a href='/scent' class="btn btn77">
               Read More <IoIosArrowRoundForward />
               </a>
               <h6>November 16 , 2023</h6>
               </div>
            </div>
        </SwiperSlide>

        <SwiperSlide>
            <div class="sheet31">
              <img src={haven}/>
              <div class="sheet32">
              <span>Article</span>
              <h4>The Scented Haven</h4>
              <p>Our raw materials derived from nature delivered to us with love by the farmers and the distillers.
                 And since we take a lot from them, we tr..</p>
                <a href='/haven' class="btn btn78">
               Read More <IoIosArrowRoundForward />
               </a>
               <h6>November 16 , 2023</h6>
               </div>
            </div>
        </SwiperSlide>

        <SwiperSlide>
            <div class="sheet33">
              <img src={aromatic}/>
              <div class="sheet34">
              <span>Article</span>
              <h4>Aromatics Anonymous</h4>
              <p>We understand that fragrances are subjective. So break the seal, 
                open the cap, and try the perfume. If you do not absolutely love it, we will.. </p>
                <a href='/aromatic' class="btn btn79">
               Read More <IoIosArrowRoundForward />
               </a>
               <h6>November 16 , 2023</h6>
               </div>
            </div>
        </SwiperSlide>
      </Swiper>
      </div>

      <div class="container sheet35">
        <h1>Testimonials</h1>
      </div>
       
      <div class="container sheet36">
        <Swiper
        slidesPerView={2}
        spaceBetween={10}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
        <div class="sheet37">
         <div class="row sheet38">
          <div class="col-md-3 sheet39">
            <img src={testi1}/>
          </div>
          <div class="col-md-9 sheet40">
            <div class="sheet41">
              <h4>Excellent!</h4>
              </div>
              <div class="sheet42">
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
        <div class="sheet43">
         <div class="row sheet44">
          <div class="col-md-3 sheet45">
            <img src={testi2}/>
          </div>
          <div class="col-md-9 sheet46">
            <div class="sheet47">
              <h4>GreatProducts!</h4>
              </div>
              <div class="sheet48">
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
        <div class="sheet49">
         <div class="row sheet50">
          <div class="col-md-3 sheet51">
            <img src={testi1}/>
          </div>
          <div class="col-md-9 sheet52">
            <div class="sheet53">
              <h4>Greatsupport!</h4>
              </div>
              <div class="sheet54">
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
  
  

<Footer/>

  
    
    </>
  )
}

export default Home