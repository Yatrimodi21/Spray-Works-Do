import React from 'react'
import './Header.css'
import sprays from '../assets/sprays.webp';
import allcategory from '../assets/allcategory.webp';
import signature from '../assets/signature.jpg';
import universal from '../assets/universal.webp';
import unisex from '../assets/unisex.webp';
import mens from '../assets/mens.webp';
import { FaUser } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";

function Header() {
  return (
    <>

    <div class="container-fluid head0">
    <div class="container head1">
     <div class="row head2">
        <div className="col-md-6 head3">
          <div class='head4'>
            <span>Monday to Friday</span> 8:00 AM - 9:00 PM
        </div>
        </div>

        <div class="col-md-3 head5">
          <div class='head6 a'>
            <select class="btn-lang">
             <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>

            <select class="btn-lang">
               <option>USD $</option>
              <option>CAD $</option>
              <option>AUS $</option>
            </select>
        </div>
        </div>

        <div className="col-md-3 head7">
          <a href='/faqs' class='active1'>FAQs</a>
          <a href='/aboutus' class='active2'>About us</a>
        </div>

        <hr class="hr"/>
  
  <div class="row row1">
    <div className="col-md-2 spray">
         <div class='d'>
      <img src={sprays} alt="" />
    <li class='seperator'>|</li>
    </div>
    </div>


<div className="col-md-10 spray1">
    <div class="dropdown">  
  <button class="btn" type="button" data-bs-toggle="dropdown" aria-expanded="false">
    All categories
  </button>
  
  <ul class="dropdown-menu container">
    <li class="row a1">
     <li class="col-md-3 a2">
      <p>Universal fragrences</p>
       <li><a href="/casalli">Cassili Eau De Parfum</a></li>
       <li><a href="/delinarose">Delina La Rosee Eau De Parfum</a></li>
       <li><a href="/delina">Delina Eau De Parfum</a></li>
       <li><a href="/pegasus">Pegasus Eau De Parfum</a></li>
       <li><a href="/oriana">Oriana Eau De Parfum</a></li>
     </li>

      <li class="col-md-3 a3">
      <p>Signature Perfumes</p>
       <li><a href="/althair">Althair Eau De Parfum</a></li>
       <li><a href="/carlisle">Carlisle Eau De Parfum</a></li>
       <li><a href="/greenley">Greenley Eau De Parfum</a></li>
       <li><a href="/herod">Herod Eau De parfum</a></li>
     </li>

      <li class="col-md-3 a4">
      <p>Unisex Perfume</p>
       <li><a href="/arabic">Cologne Arabic Air</a></li>
       <li><a href="/grip">Cologne Gripped Rose</a></li>
       <li><a href="/saphire">Cologne Sapphire Sea</a></li>
       <li><a href="/race">Cologne To The Races</a></li>
     </li>

     <li class="col-md-3 a5">
      <img src={allcategory} alt="" />
     </li>
    
    </li>
    
  </ul>
</div>
</div>

    <div class="dropdown">
    <button class="btn btn1" type="button" data-bs-toggle="dropdown" aria-expanded="false">
      Pages
    </button>
    
    <ul class="dropdown-menu container b">
      <div class="row b1">
      <div class="col-md-6 b2">
        <li><a href="/contact">Contact Us</a></li>
        <li><a href="/aboutus">About us</a></li>
        <li><a href="/faqs">Faqs</a></li>
        <li><a href="/privacy">privacy policy</a></li>
        <li><a href="/shipping">Shipping & Policy</a></li>
        <li><a href="/terms">Terms & Conditions</a></li>
      </div>
      
      </div>
      
    </ul>
  </div>


<div class="dropdown">
  <button class="btn btn2 " type="button" data-bs-toggle="dropdown" aria-expanded="false">
   Collection
  </button>
  
  <ul class="dropdown-menu container c0">
    <li class="row c1">
     <li class="col-md-3 c2">
      <a href='/signature'>
      <img src={signature} alt="" />
      <p>Signature Perfumes</p>
      </a>
     </li>

      <li class="col-md-3 c3">
        <a href='/unisex'>
          <img src={unisex} alt="" />
      <p>Unisex Perfumes</p>
      </a>
     </li>

      <li class="col-md-3 c4">
        <a href='/mens'>
          <img src={mens} alt="" />
      <p>Men's Fragrences</p>
      </a>
     </li>

     <li class="col-md-3 c5">
      <a href='/universal '>
      <img src={universal} alt="" />
      <p>Universal Perfumes</p>
      </a>
     </li>
    
    </li>
    
  </ul>
</div>

<div class="dropdown">
  <button class="btn btn3" type="button" data-bs-toggle="dropdown" aria-expanded="false">
    Blog
  </button>

  <ul class="dropdown-menu container e">
    <li class="row e1">
     <li class="col-md-6 e2">
       <li><a href="/blog">Blog page</a></li>
       <li><a href="/article">Article page</a></li>
      
     </li>
    
    </li>
    
  </ul>
</div>

<div class="dropdown">
  <button class="btn btn4" type="button" data-bs-toggle="dropdown" aria-expanded="false">
  <FaUser /></button>
  
  <ul class="dropdown-menu container f">
    <li class="row f1">
     <li class="col-md-6 f2">
       <li><a href="/login">Log in</a></li>
       <li><a href="/account">Create Account</a></li>
       <li><a href="/wishlist">Wishlist</a></li>
       <li><a href="/compare">Compare</a></li>
      
     </li>
    
    </li>
    
  </ul>
</div>

        <div class="button">
          <a class="btn btn5" href='#'>
            <FaShoppingCart /><span>$0.00</span>
          </a>
        </div>
    </div>
</div>  



     
     </div>
     </div> 
     
    </>
  )
}

export default Header