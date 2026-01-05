import React from 'react'
import './Compare.css'
import Header from './Header'
import Footer from './Footer'

function Compare() {
  return (
   <>
   <Header/>

   <div class="container-fluid log54">
   <div class="container log55">
    <div class="row log56">
      <div class="col-md-6 log57">
      <h1>Compare</h1>
      <p>There are significant differences between the EU data protection and US data privacy laws. 
    These standards must be met not only by businesses operating in the EU but also by any organization 
    that transfers personal information collected concerning citizens of the EU.</p>
         </div>
    </div>
   </div>
   </div>

    <div class="log58">
    <h1>Compare Product</h1>
   </div>

   <div class="container log59">
    <div class="row log60">
        <div class="col-md-3 log61">
            <p>Product</p>
        </div>

        <div class="col-md-3 log62">
            <p>Details</p>
        </div>

        <div class="col-md-3 log63">
            <p>Status</p>
        </div>

        <div class="col-md-3 log64">
            <p>Delete</p>
        </div>
    </div>
   </div>

   <div class="container log65">
    <div class="log66">
        <a href='#' class="btn btn146">
            Clear all
        </a>
    </div>
   </div>

   <Footer/>
   </>
  )
}

export default Compare