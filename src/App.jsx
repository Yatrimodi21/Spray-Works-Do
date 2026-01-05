import { useState } from 'react'
import {BrowserRouter , Routes , Route} from "react-router-dom"
import './App.css'
import Layout from './components/Layout'
import Home from './components/Home';
import Faqs from './components/Faqs';
import Header from './components/Header';
import Footer from './components/Footer';
import Aboutus from './components/Aboutus';
import Contact from './components/Contact';
import Privacy from './components/Privacy';
import Shipping from './components/Shipping';
import Terms from './components/Terms';
import Blog from './components/Blog';
import Aromatic from './components/Aromatic';
import Diaries from './components/Diaries';
import Sentimental from './components/Sentimental';
import Scent from './components/Scent';
import Haven from './components/Haven';
import Article from './components/Article';
import Login from './components/Login';
import Account from './components/Account';
import Wishlist from './components/Wishlist';
import Compare from './components/Compare';
import Casalli from './components/Casalli';
import Delinarose from './components/Delinarose';
import Delina from './components/Delina';
import Pegasus from './components/Pegasus';
import Orina from './components/Oriana';
import Althair from './components/Althair';
import Carlisle from './components/Carlisle';
import Greenley from './components/Greenley';
import Herod from './components/Herod';
import Arabic from './components/Arabic';
import Grip from './components/Grip';
import Saphire from './components/Saphire';
import Race from './components/Race';
import Signature from './components/Signature';
import Unisex from './components/Unisex';
import Mens from './components/Mens';
import Universal from './components/Universal';
import Products from './components/Products';




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route index element={<Header/>}/>
      <Route index element={<Footer/>}/>
      <Route path='/faqs' element={<Faqs/>}/>
      <Route path='/aboutus' element={<Aboutus/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/privacy' element={<Privacy/>}/>
      <Route path='/shipping' element={<Shipping/>}/>
      <Route path='/terms' element={<Terms/>}/>
      <Route path='/blog' element={<Blog/>}/>
      <Route path='/aromatic' element={<Aromatic/>}/>
      <Route path='/diaries' element={<Diaries/>}/>
      <Route path='/sentimental' element={<Sentimental/>}/>
      <Route path='/scent' element={<Scent/>}/>
      <Route path='/haven' element={<Haven/>}/>
      <Route path='/article' element={<Article/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/account' element={<Account/>}/>
      <Route path='/wishlist' element={<Wishlist/>}/>
      <Route path='/compare' element={<Compare/>}/>
      <Route path='/casalli' element={<Casalli/>}/>
      <Route path='/delinarose' element={<Delinarose/>}/>
      <Route path='/delina' element={<Delina/>}/>
      <Route path='/pegasus' element={<Pegasus/>}/>
      <Route path='/oriana' element={<Orina/>}/>
      <Route path='/althair' element={<Althair/>}/>
      <Route path='/carlisle' element={<Carlisle/>}/>
      <Route path='/greenley' element={<Greenley/>}/>
      <Route path='/herod' element={<Herod/>}/>
      <Route path='/arabic' element={<Arabic/>}/>
      <Route path='/grip' element={<Grip/>}/>
      <Route path='/saphire' element={<Saphire/>}/>
      <Route path='/race' element={<Race/>}/>
      <Route path='/signature' element={<Signature/>}/>
      <Route path='/unisex' element={<Unisex/>}/>
      <Route path='/mens' element={<Mens/>}/>
      <Route path='/universal' element={<Universal/>}/>
      <Route path='/products' element={<Products/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
