import React from 'react'
import './Login.css'
import Header from './Header'
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoIosArrowRoundBack } from "react-icons/io";
import Footer from './Footer';

function Login() {
  return (
    <>
    <Header/>

     <div className='mt-2 pt-5'>

            <div class="container log1">
        <div class="login1">
            <a href='/' class="btn btn139">
               <IoIosArrowRoundBack class="icon92"/> Back to home
           </a>
        </div>
        <div class="log2">
            <h1>Already Registered ?</h1>
        </div>
        </div>
           <div class="container log3">
            <div class="log4">
                <p>Already Registered ?</p>
            </div>
            </div>
      

        <div class="container log5">
            <div class="log6">
                <p>I am a returning customer</p>
            </div>
            <form>
                <div class="row log7">
      <div class="col-md-6 log8">
      <label for="email" class="log9">E-Mail:</label>
      <input type="email" class="log10" placeholder='Email'/>
      </div>

      <div class="col-md-6 log11">
      <label for="passward" class="log12">Passward:</label>
      <input type="passward" class="log13" placeholder='Passward'/>
      </div>
      </div>
            </form>
        </div>

        <div class="container log14">
            <div class="log15">
                 <a href='#' class="btn btn140">
                Forgot Passward ?
                </a>

                <a href='#' class="btn btn141">
                Login <IoIosArrowRoundForward />
                </a>
            </div>
        </div>

        <div class="container log16">
            <div class="log17">
                 <p>If you dont't have an account</p>
                <a href='/account' class="btn btn142">
                Register <IoIosArrowRoundForward />
                </a>
            </div>
        </div>
     </div>

        <Footer/>
    </>
  )
}

export default Login