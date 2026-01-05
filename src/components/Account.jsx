import React from 'react'
import './Account.css'
import Header from './Header'
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoIosArrowRoundBack } from "react-icons/io";
import Footer from './Footer';

function Account() {
  return (
    <>
    <Header/>

<div className='mt-2 pt-5'>
    <div class="container log18">
            <div class="log19">
                <a href='/' class="btn btn143">
                   <IoIosArrowRoundBack class="icon93"/> Back to home
               </a>
            </div>
            <div class="log20">
                <h1>Create Account</h1>
            </div>
            </div>
       
    
            <div class="container log21">
                <div class="log22">
                    <p>Your Personal Details</p>
                </div>
                </div>
          
    
            <div class="container log23">
                <form>
                <div class="row log24">
          <div class="col-md-6 log25">
          <label for="First Name" class="log26">First Name</label>
          <input type="text" class="log27" placeholder='First Name'/>
          </div>
    
          <div class="col-md-6 log28">
          <label for="Last Name" class="log29">Last Name</label>
          <input type="text" class="log30" placeholder='Last Name'/>
          </div>

          <div class="col-md-12 log31">
          <label for="Email" class="log32">Email</label>
          <input type="email" class="log33" placeholder='Email'/>
          </div>
          </div>
                </form>
            </div>
    
            <div class="container log34">
                <div class="log35">
                    <p>Your Passward</p>
            <form>
                <div class="row row1">
              <div class="col-md-12 log36">
              <label for="passward" class="log37">Passward</label>
              <input type="passward" class="log38" placeholder='passward'/>
              </div>
              </div>
          </form>
                  
            </div>
            </div>

            <div class="container log39">
                        <div class="log40">
                            <a href='#' class="btn btn144">
                            Create<IoIosArrowRoundForward />
                            </a>
                        </div>
                    </div>

            </div>

            <Footer/>
    
    </>
  )
}

export default Account