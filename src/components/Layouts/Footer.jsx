import React, { useState, useEffect } from 'react'
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function Footer() {

  const [ isVisible, setIsVisible ] = useState(false);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const listenToScroll = () => {
    let heightToHidden = 250;
    const windowScroll = document.body.scrollTop || document.documentElement.scrollTop;

    windowScroll > heightToHidden ? setIsVisible(true) : setIsVisible(false);
  };

  useEffect(() =>{
    window.addEventListener("scroll", listenToScroll);
  });

  return (
    <>
      <footer>
          <Container>
              <Row>
                 <Col sm={6} lg={3} className='mb-4 mb-lg-0 border-end border-dark'>
                    <div class="text-center">
                        <h5>Location</h5>
                        <p>123 Johar Town</p>
                        <p>Main Boulevard, Lahore 54782</p>
                        <p>Pakistan</p>
                    </div>
                 </Col>

                 <Col sm={6} lg={3} className='mb-4 mb-lg-0 border-end border-dark'>
                    <div class="text-center">
                        <h5>Working Hours</h5>
                        <p>Mon-Fri: 9:00AM - 10:00PM</p>
                        <p>Sat-Sun: 11:00AM - 11:00PM</p>
                    </div>
                 </Col>

                 <Col sm={6} lg={3} className='mb-4 mb-lg-0 border-end border-dark'>
                    <div class="text-center">
                        <h5>Order Now</h5>
                        <p>One Tap to Satisfy Your Cravings</p>
                        <p><Link to="tel:111456999" className='calling'>111-456-999</Link></p>
                    </div>
                 </Col>

                   <Col sm={6} lg={3} className='mb-4 mb-lg-0'>
                    <div class="text-center">
                        <h5>Follow Us</h5>
                        <p>Get a Taste of Our Updates on Social Platforms</p>
                        <ul className='list-unstyled text-center mt-2'>
                           <li><Link to="/"><i class="bi bi-facebook"></i></Link></li>
                           <li><Link to="/"><i class="bi bi-twitter"></i></Link></li>
                           <li><Link to="/"><i class="bi bi-instagram"></i></Link></li>
                           <li><Link to="/"><i class="bi bi-youtube"></i></Link></li>
                        </ul>
                    </div>
                 </Col>
                 
              </Row>

              <Row className='copyright'>
                  <Col>
                     <div>
                         <ul className='list-unstyled text-center mt-2'>
                           <li><Link to="/"> © 2025 <span>Food Hunter</span>. All Rights Reserved</Link>
                           </li>
                           <li><Link to="/">About Us</Link></li>
                           <li><Link to="/">Terms of Use</Link></li>
                           <li><Link to="/">Privacy Policy</Link></li>
                        </ul>
                     </div>
                  </Col>
              </Row>
          </Container>
      </footer>

      {isVisible && (
          <div class="scroll-top" onClick={scrollTop}>
          <i class="bi bi-arrow-up"></i>
         </div>
        )}
      
    </>
  )
}

export default Footer
