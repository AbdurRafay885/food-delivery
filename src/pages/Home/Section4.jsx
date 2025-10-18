import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import StoreIOS from "../../assets/shop/app-store.png";
import StoreGoogle from "../../assets/shop/google-play.png";
import DownloadImage from "../../assets/shop/e-shop.png";

function Section4() {
  return (
    <>
      <section className="shop-section">
         <Container>
            <Row className="text-align-center">
                <Col lg={6} className="text-center text-lg-start mb-5 mb-lg-0">
                  <h4>Download mobile App and</h4>
                  <h2>Save up to 20%</h2>
                  <p>Enjoy exclusive app-only deals, faster checkout, and real-time order tracking — all in one place. Download now and start saving!</p>

                   <Link to="/">
                        <img src={StoreIOS} alt="IOS" className="img-fluid store me-3"/>
                   </Link>
                   <Link to="/">
                        <img src={StoreGoogle} alt="Android" className="img-fluid store me-3"/>
                   </Link>
                </Col>

                <Col lg={6} className="e-shop">
                <img src={DownloadImage} alt="e-shop" className="img-fluid" />
                </Col>
            </Row>
            </Container>
        </section>
    </>
  )
}

export default Section4
