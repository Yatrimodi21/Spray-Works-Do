import React from 'react'
import './Wishlist.css'
import Header from './Header'
import Footer from './Footer'

function Wishlist() {
  return (
    <>
    <Header/>

    
   <div class="container-fluid log41">
   <div class="container log42">
    <div class="row log43">
      <div class="col-md-6 log44">
      <h1>Wishlist</h1>
      <p>There are significant differences between the EU data protection and US data privacy laws. 
    These standards must be met not only by businesses operating in the EU but also by any organization 
    that transfers personal information collected concerning citizens of the EU.</p>
         </div>
    </div>
   </div>
   </div>

   <div class="log45">
    <h1>Wishlist(0)</h1>
   </div>

   <div class="container log46">
    <div class="row log47">
        <div class="col-md-3 log48">
            <p>Product</p>
        </div>

        <div class="col-md-3 log49">
            <p>Details</p>
        </div>

        <div class="col-md-3 log50">
            <p>Cart button</p>
        </div>

        <div class="col-md-3 log51">
            <p>Delete</p>
        </div>
    </div>
   </div>

   <div class="container log52">
    <div class="log53">
        <a href='#' class="btn btn145">
            Clear all
        </a>
    </div>
   </div>

   <Footer/>
    </>

    
  )
}

export default Wishlist