import React from 'react'
import './Footer.css'
import sprays from '../assets/sprays.webp';
import { AiOutlineYoutube } from "react-icons/ai";
import { FaFacebookMessenger } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <>
            <div class="footer">
              <div class="container sheet55">
                <div class="row sheet56">
                  <div class="col-md-4 sheet57">
                    <img src={sprays}/>
                    <p>Precision sprayers ensure targeted application, 
                      minimizing environmental impact while maximizing crop yield and health. 
                      Furthermore, irrigation systems utilize sprays to distribute water efficiently.</p>
                  </div>
      
                  <div class="col-md-1 sheet58">
                    <h5>Navigation:</h5>
                    <ul>
                   <li><a href="">Home</a></li>
                   <li><a href="">Catalog</a></li>
                   <li><a href="">Contact</a></li>
                   </ul>
                  </div>
      
                   <div class="col-md-2 sheet59">
                    <h5>About:</h5>
                    <ul>
                   <li><a href="">Contact</a></li>
                   <li><a href="">About us</a></li>
                   <li><a href="">Faqs</a></li>
                   <li><a href="">Privacy Policy</a></li>
                   <li><a href="">Shipping & Policy</a></li>
                   <li><a href="">Terms & Conditions</a></li>
                   </ul>
                  </div>
      
                  <div class="col-md-3 sheet60">
                    <h5>Share:</h5>
                    <a class="btn btn80" href='#'>
                  <AiOutlineYoutube /></a>
                  <a class="btn btn81" href='#'>
                  <FaFacebookMessenger /></a>
                  <a class="btn btn82" href='#'>
                  <FaInstagram /></a>
                  <a class="btn btn83" href='#'>
                 <FaSquareXTwitter /></a>
                  </div>
                </div>
              </div>
            </div>
    </>
  )
}

export default Footer