import { React, useState } from "react";
import "tailwindcss";
import  { useLocation, useNavigate} from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

const Home = () => {
  const [clicked, setclicked] = useState(false);
  const [show , setshow] = useState(false);
  const [show2 , setshow2] = useState(false);
  const [show3 , setshow3] = useState(false);
  const [show4 , setshow4] = useState(false);
  const [show5, setshow5] = useState(false);

  const location = useLocation();
  const username = location.state?.username || "Guest";

  const navigate = useNavigate();
  return (
    <>
      <div className="home">
        <div className="navbar bg-white-200 h-25 w-full">
          <div className="buy">
            <ul className="listOne flex pt-8.5 text-black gap-7 pl-30 cursor-pointer">
              <li onClick ={()=>{setshow(!show)}}>Buy</li>
              <li onClick ={()=>{setshow2(!show2)}}>Rent</li>
              <li onClick ={()=>{setshow3(!show3)}}>Sell</li>
              <li onClick ={()=>{setshow4(!show4)}}>Got a mortgage</li>
            </ul>
          </div>
          <div className="logo  flex justify-center -mt-7">
            <img
              className="image h-11 w-20"
              src="public/images/logo.png"
              alt="Willow Logo"
            />
          </div>
          <div className="sign">
            <ul className="ListTwo flex text-black gap-7 justify-end mr-30 -mt-10 cursor-pointer">
              <li onClick ={()=>{setshow5(!show5)}}>Manage Rentals</li>
              <li>Advertise</li>
              <li>Help</li>
              <li>WelCome, {username}!</li>
            </ul>
          </div>
        </div>
        <div className={`h-50 w-full  bg-white border-t-2 border-gray-100 ${show ? "block" : "hidden"}`}>
          <div className=' ml-30 mt-5 flex gap-5'>
          <ul>
            <h1 className='font-bold'>Home for sale</h1>
            <li className='mt-2 hover:underline'>Home for sale</li>
            <li className='mt-2 hover:underline'>Foreclosures</li>
            <li className='mt-2 hover:underline'>For sale by owner </li>
            <li className='mt-2 hover:underline'>Open houses</li>
            <li></li>
          </ul>
          <div className="border-r-1"></div>
          <ul>
            <li className='mt-5'>New Construction </li>
            <li className='mt-2'>Coming Soon </li>
            <li className='mt-2'>Recent home sales</li>
            <li className='mt-2'>All homes</li>
          </ul>
          </div>
        </div>
        <div className={`h-50 w-full  bg-white border-t-2 border-gray-100 ${show2 ? "block" : "hidden"}`}>
           <div className=' ml-30 mt-5 flex gap-5'>
          <ul>
            <h1 className='font-bold'>Home for sale</h1>
            <li className='mt-2 hover:underline'>Home for sale</li>
            <li className='mt-2 hover:underline'>Foreclosures</li>
            <li className='mt-2 hover:underline'>For sale by owner </li>
            <li className='mt-2 hover:underline'>Open houses</li>
            <li></li>
          </ul>
          <div className="border-r-1"></div>
          <ul>
            <li className='mt-5'>New Construction </li>
            <li className='mt-2'>Coming Soon </li>
            <li className='mt-2'>Recent home sales</li>
            <li className='mt-2'>All homes</li>
          </ul>
          </div>
        </div>
        <div className={`h-50 w-full  bg-white border-t-2 border-gray-100 ${show3 ? "block" : "hidden"}`}>
           <div className=' ml-30 mt-5 flex gap-5'>
          <ul>
            <h1 className='font-bold'>Home for sale</h1>
            <li className='mt-2 hover:underline'>Home for sale</li>
            <li className='mt-2 hover:underline'>Foreclosures</li>
            <li className='mt-2 hover:underline'>For sale by owner </li>
            <li className='mt-2 hover:underline'>Open houses</li>
            <li></li>
          </ul>
          <div className="border-r-1"></div>
          <ul>
            <li className='mt-5'>New Construction </li>
            <li className='mt-2'>Coming Soon </li>
            <li className='mt-2'>Recent home sales</li>
            <li className='mt-2'>All homes</li>
          </ul>
          </div>
        </div>
        <div className={`h-50 w-full  bg-white border-t-2 border-gray-100 ${show4 ? "block" : "hidden"}`}>
           <div className=' ml-30 mt-5 flex gap-5'>
          <ul>
            <h1 className='font-bold'>Home for sale</h1>
            <li className='mt-2 hover:underline'>Home for sale</li>
            <li className='mt-2 hover:underline'>Foreclosures</li>
            <li className='mt-2 hover:underline'>For sale by owner </li>
            <li className='mt-2 hover:underline'>Open houses</li>
            <li></li>
          </ul>
          <div className="border-r-1"></div>
          <ul>
            <li className='mt-5'>New Construction </li>
            <li className='mt-2'>Coming Soon </li>
            <li className='mt-2'>Recent home sales</li>
            <li className='mt-2'>All homes</li>
          </ul>
          </div>
        </div>
        <div className={`h-50 w-full  bg-white border-t-2 border-gray-100 ${show5 ? "block" : "hidden"}`}>
           <div className=' ml-30 mt-5 flex gap-5'>
          <ul>
            <h1 className='font-bold'>Home for sale</h1>
            <li className='mt-2 hover:underline'>Home for sale</li>
            <li className='mt-2 hover:underline'>Foreclosures</li>
            <li className='mt-2 hover:underline'>For sale by owner </li>
            <li className='mt-2 hover:underline'>Open houses</li>
            <li></li>
          </ul>
          <div className="border-r-1"></div>
          <ul>
            <li className='mt-5'>New Construction </li>
            <li className='mt-2'>Coming Soon </li>
            <li className='mt-2'>Recent home sales</li>
            <li className='mt-2'>All homes</li>
          </ul>
          </div>
        </div>
        <div className="home-image relative">
          <img
            className=" home h-100 w-full"
            src="public/images/home3-image.jpg"
          ></img>
          <div>
            <h1 className=" text text-white -mt-60 font-extrabold drop-shadow-md ml-20 text-6xl">
              Agents.Tours.
              <br />
              Loans.Homes.
            </h1>
          </div>
          <div>
            <input
              type="text"
              placeholder="Enter an address, neighborhood, City or Zip Code"
              className={` mt-5 ml-20 bg-white text-black w-100 h-15 rounded-lg border-2 border-white
              ${clicked ? "border-blue-500" : "border-white"}`}
              onClick={() => setclicked(true)}
            />
          </div>
          <div className=" search-icon flex ml-111 -mt-9 h-10 w-10 hover:bg-gray-100">
            <i class="fa-solid fa-magnifying-glass h-5 w-5 cursor-pointer"></i>
          </div>
        </div>
        <div className="middle-page mt-20 ml-70">
          <div>
            <div className="mt-50">
              <h1 className="text-2xl font-bold">Get home recommendations</h1>
              <span className="">
                Sign in for a more personalized experience.
              </span>
              <br></br>
              <button
                className="btn mt-5 h-10 w-20 border rounded-2xl border-blue-500 text-blue-900 font-bold
                hover:bg-blue-100 cursor-pointer"
                onClick = {() => navigate("/Authentication")}
                >
                Sign in
              </button>
            </div>
            <div className="right-image">
              <img
                className="ml-120 -mt-60"
                src="public/images/middle-home.webp"
              ></img>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-1xl -ml-30">
              Find homes you can afford with BuyAbility℠
            </h1>
            <span className='-ml-30'>
              Answer a few questions. We'll highlight homes you're likely to
              qualify for.
            </span>
          </div>
          <div className='flex gap-10'>
            <div className="first border-1 h-60 w-90 rounded-2xl mt-5 -ml-30">
              <div>
                <div className="mt-5 ">
                  <div className=" pl-5">
                    <span className="text-blue-500 font-bold">Willow</span>
                    <span className="text-black">Homes Loans</span>
                  </div>
                  <div>
                    <ul className="flex gap-20 mt-2">
                      <li className="pl-5">
                        <span className="font-extrabold text-2xl">$ - -</span>
                        <br></br>
                        <span>Suggested target price</span>
                      </li>
                      <li>
                        <span className="font-extrabold text-2xl">$ - -</span>
                        <br></br>
                        <span>BuyAbility℠</span>
                      </li>
                    </ul>
                    <ul className="flex gap-10">
                      <li className="pl-5">
                        <span className="font-extrabold text-2xl">$ - -</span>
                        <br></br>
                        <span>Mo. Payment</span>
                      </li>
                      <li>
                        <span className="font-extrabold text-2xl">- - %</span>
                        <br></br>
                        <span>Today's rate</span>
                      </li>
                      <li>
                        <span className="font-extrabold text-2xl">- - %</span>
                        <br></br>
                        <span>APR</span>
                      </li>
                    </ul>
                    <button className="btn font-bold cursor-pointer  text-white mt-25 h-15 w-85 bg-blue-600 border-blue-600 rounded-2xl">Lets Get Started</button>
                  </div>
                </div>
              </div>
            </div>
            <div className='flex gap-5 mt-5'>
                <div className='h-75 w-70 shadow-lg border-transparent rounded-2xl'>
                    <img src='public/images/home-list1.webp' className='border rounded-t-2xl'></img>
                    <div className='h-5 mt-5 w-50 ml-3 bg-gray-100 border-gray-400 rounded-3xl'></div>
                    <div className='h-5 mt-2 w-65 ml-3 bg-gray-100 border-gray-400 rounded-3xl'></div>
                    <div className='h-5 mt-2 w-50 ml-3 bg-gray-100 border-gray-400 rounded-3xl'></div>
                </div >
                <div className='h-75 w-70 shadow-lg border-transparent rounded-2xl'>
                    <img src='public/images/home-list2.webp' className='border rounded-t-2xl'></img>
                    <div className='h-5 mt-5 w-50 ml-3 bg-gray-100 border-gray-400 rounded-3xl'></div>
                    <div className='h-5 mt-2 w-65 ml-3 bg-gray-100 border-gray-400 rounded-3xl'></div>
                    <div className='h-5 mt-2 w-50 ml-3 bg-gray-100 border-gray-400 rounded-3xl'></div>
                </div>
                <div className='h-75 w-70 shadow-lg border-transparent rounded-2xl'>
                    <img src='public/images/home-list3.webp' className='border rounded-t-2xl'></img>
                    <div className='h-5 mt-5 w-50 ml-3 bg-gray-100 border-gray-400 rounded-3xl'></div>
                    <div className='h-5 mt-2 w-65 ml-3 bg-gray-100 border-gray-400 rounded-3xl'></div>
                    <div className='h-5 mt-2 w-50 ml-3 bg-gray-100 border-gray-400 rounded-3xl'></div>
                </div>
            </div>
          </div>
        </div>
        <div className='h-150 w-full bg-gray-100 mt-10 flex gap-8'>
            <div className=' bg-white h-[30rem] w-[25rem] ml-35 mt-15 shadow-2xl border-1 rounded-2xl border-gray-400'>
                <img className='h-40 w-40 ml-[7.5rem] mt-5'src='public/images/byhome-image.webp'></img>
                <h1 className='text-center text-2xl font-extrabold mt-5'>Buy a home</h1>
                <p className='text-center text-1xl pl-2 pr-2 mt-5'>Find your place with an immersive photo experience and the most listings, including things you won’t find anywhere else</p>
                <button className="btn mt-15 h-10 w-35 ml-30 border rounded-2xl border-blue-500 text-blue-900 font-bold
                hover:bg-blue-100" onClick = {() => navigate("/Buy")}>Browse homes</button>
            </div>
            <div className='bg-white h-[30rem] w-[25rem] mt-15 shadow-2xl border-1 rounded-2xl border-gray-400'>
                <img className='h-40 w-40 ml-[7.5rem] mt-5' src='public/images/sellhome-image.webp'></img>
                <h1 className='text-center text-2xl font-extrabold mt-5'>Sell a home</h1>
                <p className='text-center text-1xl pl-2 pr-2 mt-5'>No matter what path you take to sell your home, we can help you navigate a successful sale.</p>
                <button className="btn mt-20 h-10 w-35 ml-32 border rounded-2xl border-blue-500 text-blue-900 font-bold
                hover:bg-blue-100" onClick = {() => navigate("/Sell")}>See your Options</button>
            </div>
            <div className=' bg-white h-[30rem] w-[25rem] mt-15 shadow-2xl border-1 rounded-2xl border-gray-400'>
                <img className='h-40 w-40 ml-[7.5rem] mt-5' src='public/images/renthome-image.webp'></img>
                <h1 className='text-center text-2xl font-extrabold mt-5'>Rent a home</h1>
                <p className='text-center text-1xl pl-2 pr-2 mt-5'>We’re creating a seamless online experience – from shopping on the largest rental network, to applying, to paying rent.</p>
                <button className="btn mt-15 h-10 w-35 ml-32 border rounded-2xl border-blue-500 text-blue-900 font-bold
                hover:bg-blue-100" onClick = {() => navigate("/Last")}>Find rentals</button>
            </div>
        </div>
        <div className='footer'>
            <div className='text-center mt-5 font-bold text-2xl cursor-pointer'><h1>About</h1></div>
            <ul className='flex gap-10 justify-center pt-5'>
                <li className='hover:underline cursor-pointer'>About</li>
                <li className='hover:underline cursor-pointer'>Research</li>
                <li className='hover:underline cursor-pointer'>Careers</li>
                <li className='hover:underline cursor-pointer'>Help</li>
                <li className='hover:underline cursor-pointer'>Advertise</li>
                <li className='hover:underline cursor-pointer'>Learn</li>
                <li className='hover:underline cursor-pointer'>AI</li>
            </ul>
            <div className='media text-center'>
                <i className="fa-brands fa-instagram text-blue-700 text-2xl mt-5 cursor-pointer"></i>
                <i class="fa-brands fa-facebook  text-blue-700 text-2xl mt-5 cursor-pointer"></i>
            </div>
            <div className='h-10'>

            </div>
        </div>
      </div>
    </>
  );
};

export default Home;
