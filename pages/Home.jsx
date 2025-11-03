import React from 'react'
import "../src/App.css"
import haircut1 from "../src/assets/haircut1.jpg"
import scissor1 from "../src/assets/scissor1.png"
import haircut2 from "../src/assets/haircut2.jpg"
import haircut3 from "../src/assets/haircut3.jpg"
import washinghair from "../src/assets/washinghair.jpg"
import redscissor from "../src/assets/redscissor.png"
import haircuticon from "../src/assets/haircuticon.png"
import upscissors from "../src/assets/upscissors.png"
import hairdryer from "../src/assets/hairdryer.png"
import mansmiling from "../src/assets/mansmiling.jpg"
import mansmiling2 from "../src/assets/mansmiling2.jpg"
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";


const Home = () => {

    const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1
  }
};

  return (
    <div>
        <div className='hero'>
            
             {/* <h1 className='title'>BARBERZ</h1> */}
            <div className='herotitle'>
                <h2>More Than Just A Haircut</h2>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta veritatis in tenetur doloremque, maiores doloribus officia iste. Dolores.
                </p>
            <button>LEARN MORE</button>
            </div>
            
        </div>

        <div className='welcome'>
            <div className='img1'>
                <img src={haircut1} alt="" />
                <div className='circle'>
                    <h1>3</h1>
                    <h2>years in excellent service</h2>
                </div>
            </div>

            <div className='welctxt'>
                <div>
                    <h1>Welcome to Barberz!</h1>
                </div>

                <div className='icon1'>
                    <img src={scissor1} alt="" />
                </div>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                </p>
                <button>LEARN MORE</button>
            </div>
            
        </div>

        <div className='services'>
            <h1>Services & Pricing</h1>
            <img src={scissor1} alt="" />
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
            </p>
            <div className='jointbutton'>
                <button>PREV</button>
                <button>NEXT</button>
            </div>
        </div>
           

        <div className='pricing'>
            <div className='price1'>
                <img src={haircut2} alt="" />
                <h1>Haircut</h1>
                <h2>--------------</h2>                               
                <div className='pricelist0'>
                    <div className='pricelist1'>
                   <div><p className='plitem'>Men's Cut</p></div>
                   <div><p className='plprice'>$29.00</p></div>
                </div>
                <div className='pricelist2'>
                   <div><p className='plitem'>Men's Cut with Shampoo and Blow Dry</p></div>
                   <div><p className='plprice'>$10.00</p> </div>                   
                </div>
                <div className='pricelist3'>
                   <div><p className='plitem'>Ladies Cut with Shampoo and Blow Dry</p></div>
                   <div><p className='plprice'>$32.00</p></div>
                </div>
                <div className='pricelist4'>                    
                   <div><p className='plitem'>Head Shave</p></div>
                   <div><p className='plprice'>$23.00</p></div>
                </div>
                 <div className='pricelist5'>
                   <div><p className='plitem'>Hair Art</p></div>
                   <div><p className='plprice'>$54.00</p> </div>
                </div>
                </div>              
            </div>
            <div className='price2'>
                <img src={haircut3} alt="" />                
                 <h1>Hair Styling</h1>
                <h2>--------------</h2>                               
                <div className='pricelist0'>
                    <div className='pricelist1'>
                   <div><p className='plitem'>Shampoo</p></div>
                   <div><p className='plprice'>$29.00</p></div>
                </div>
                <div className='pricelist2'>
                   <div><p className='plitem'>Blow Dry</p></div>
                   <div><p className='plprice'>$10.00</p> </div>                   
                </div>
                <div className='pricelist3'>
                   <div><p className='plitem'>Iron</p></div>
                   <div><p className='plprice'>$32.00</p></div>
                </div>
                <div className='pricelist4'>                    
                   <div><p className='plitem'>Brazillian Blow Out</p></div>
                   <div><p className='plprice'>$23.00</p></div>
                </div>
                 <div className='pricelist5'>
                   <div><p className='plitem'>Hair Art</p></div>
                   <div><p className='plprice'>$54.00</p> </div>
                </div>
                </div>
            </div>

            <div className='price3'>
                <img src={washinghair} alt="" />
                <h1>Hair Scalp Care</h1>
                <h2>--------------</h2>                               
                <div className='pricelist0'>
                    <div className='pricelist1'>
                   <div><p className='plitem'>Shampoo</p></div>
                   <div><p className='plprice'>$29.00</p></div>
                </div>
                <div className='pricelist2'>
                   <div><p className='plitem'>Blow Dry</p></div>
                   <div><p className='plprice'>$10.00</p> </div>                   
                </div>
                <div className='pricelist3'>
                   <div><p className='plitem'>Iron</p></div>
                   <div><p className='plprice'>$32.00</p></div>
                </div>
                <div className='pricelist4'>                    
                   <div><p className='plitem'>Brazillian Blow Out</p></div>
                   <div><p className='plprice'>$23.00</p></div>
                </div>
                 <div className='pricelist5'>
                   <div><p className='plitem'>Hair Art</p></div>
                   <div><p className='plprice'>$54.00</p> </div>
                </div>
                </div>
            </div>

        </div>

        <div className='morestyles'>
            <h1>More Hair Styles</h1>
            <img src={scissor1} alt="" />
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
            </p>
        </div>

        <div className='morestyles2'>
            <div className='price4'>
                <img src={washinghair} alt="" />
                <h1>Beard Shaving</h1>
                <p>$50.00 only</p>                
            </div>
            <div className='price4'>
                <img src={haircut3} alt="" />
                <h1>Crew Cut</h1>
                <p>$50.00 only</p>                
            </div>
            <div className='price4'>
                <img src={haircut1} alt="" />
                <h1>Beard Trim</h1>
                <p>$50.00 only</p>                
            </div>
        </div>

        <div className='moreserves'>
            <div className='servicetxt'>
                <h1>More Services</h1>
                <img src={redscissor} alt="" />
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                </p>
            </div>

            <div className='servicesicons1'>
                <div className='servicesicons'>
                    <div className='scircle'> 
                        <img className='sicon' src={haircuticon} alt="" /> 
                    </div>
                    <h1>Hair Cut</h1>
                    <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                    </p>
                </div>
                 <div className='servicesicons'>
                    <div className='scircle'>
                        <img className='sicon' src={haircuticon} alt="" /> 
                    </div>
                    <h1>Facial & Body Care</h1>
                    <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                    </p>
                </div>
                 <div className='servicesicons'>
                    <div className='scircle'>
                        <img className='sicon' src={upscissors} alt="" /> 
                    </div>
                    <h1>Massages</h1>
                    <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                    </p>
                </div>
            </div>

            <div className='servicesicons1'>
                <div className='servicesicons'>
                    <div className='scircle'>
                        <img className='sicon' src={haircuticon} alt="" /> 
                    </div>
                    <h1>Hair Cut</h1>
                    <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                    </p>
                </div>
                 <div className='servicesicons'>
                    <div className='scircle'>
                        <img className='sicon' src={hairdryer} alt="" /> 
                    </div>
                    <h1>Facial & Body Care</h1>
                    <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                    </p>
                </div>
                 <div className='servicesicons'>
                    <div className='scircle'>
                        <img className='sicon' src={haircuticon} alt="" /> 
                    </div>
                    <h1>Massages</h1>
                    <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                    </p>
                </div>
            </div>
        </div>
        
        <div className='morestyles'>
            <h1>Our Top Client Says</h1>
            <img src={scissor1} alt="" />
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
            </p>
        </div>

        <div className='topclients'>
            <div className='comments'>
                <div className='profile'>
                    <img className='cmntimage' src={mansmiling} alt="" />
                    <h1>Mike Fisher</h1>
                </div>
                <p>
                    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!"
                </p>
            </div>
            <div  className='comments'>
                <div className='profile'>
                    <img className='cmntimage' src={mansmiling2} alt="" />
                    <h1>Jean Stanley</h1>
                </div>
                <p>
                    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!"
                </p>
            </div>
             <div className='comments'>
                 <div className='profile'>
                    <img className='cmntimage' src={mansmiling} alt="" />
                    <h1>Katie Rose</h1>
                </div>
                <p>
                    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!"
                </p>
            </div>
        </div>
        
        <div className='morestyles'>
            <h1>Our Blog</h1>
            <img src={scissor1} alt="" />
            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
            </p>
        </div>

        <div className='blogposts'>
            <div className='post'>
                <img src={washinghair} alt="" />
                <h1>Lorem ipsum dolor sit amet</h1>
                <div className='postinfo'>
                    <h2>20th Dec, 2023</h2>
                    <h3>by</h3>
                    <p>Admin</p>
                </div>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                </p>                
            </div>
            <div className='post'>
                <img src={haircut1} alt="" />
                <h1>Lorem ipsum dolor sit amet</h1>
                 <div className='postinfo'>
                    <h2>20th Dec, 2023</h2>
                    <h3>by</h3>
                    <p>Admin</p>
                </div>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                </p>                
            </div>
            <div className='post'>
                <img src={haircut3} alt="" />
                <h1>Lorem ipsum dolor sit amet</h1>
                 <div className='postinfo'>
                    <h2>20th Dec, 2023</h2>
                    <h3>by</h3>
                    <p>Admin</p>
                </div>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure nesciunt nemo vel earum maxime neque!
                </p>                
            </div>
        </div>
        <div className='hero2'>
             <div className='herotitle2'>
                <h2>More Than Just A Haircut</h2>
                <img src={redscissor} alt="" />
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta veritatis in tenetur doloremque, maiores doloribus officia iste. Dolores.
                </p>
                <button>CONTACT US NOW</button>
            </div> 
        </div>
        <div className='end'>
            <div className='end1'>
                <img className='endimg' src={washinghair} alt="" />
                <div className='about'>
                <h1>About Us</h1>
                <p>
                    Far far away, behind the word <br /> mountains, far from the countries <br /> Vokalia and Consonantia, there <br /> live the blind texts
                </p>
                </div>
            </div>
            <div className='end2'>
                <h1>Quick Links</h1>
                <p>About Us</p>
                <p>Testimonials</p>
                <p>Terms of Service</p>
                <p>Privacy</p>
                <p>Contact</p>
            </div>
            <div className='end03'>
                <h1>Newsletter</h1>
                <div className='end3'>
                    <input type="text" placeholder='Email' />
                    <button>SEND</button>
                </div>
            </div>
        </div>
        <div className='endbottom'>
            <h1>Copyright ©2025 All rights reserved | This template is made with  by</h1>
            <h2>Colorlib</h2>
        </div>
        <div  className='carousel'>
            <Carousel 
            responsive={responsive}
            autoPlaySpeed={5000}
            autoPlay={true}
            infinite={true}
            showDots={true}
            swipeable={false}
            containerClass='carouselcontainer'
            >
            <div style={{height: "400px", width:"300px", backgroundColor:"purple"}}>Item 1</div>
            <div style={{height: "400px", width:"300px", backgroundColor:"purple"}}>Item 2</div>
            <div style={{height: "400px", width:"300px", backgroundColor:"purple"}}>Item 3</div>
            <div style={{height: "400px", width:"300px", backgroundColor:"purple"}}>Item 4</div>
            <div style={{height: "400px", width:"300px", backgroundColor:"purple"}}>Item 4</div>
            <div style={{height: "400px", width:"300px", backgroundColor:"purple"}}>Item 4</div>
            <div style={{height: "400px", width:"300px", backgroundColor:"purple"}}>Item 4</div>
        </Carousel>;
            

        </div>
       
        

    </div>
  )
}

export default Home