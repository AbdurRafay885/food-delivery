import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import Burger from "../../assets/hero/burger1.png";
import { Link } from 'react-router-dom';

function Section1() {
  return (
    <section className="hero-section">
        <Container>
            <Row>
                <Col lg={7} className="mb-5 mb-lg-0">
                  <div className="position-relative">
                    <img src={Burger} alt="Hero" className="image-fluid burger-image" />
                    <div className="price-badge">
                        <div className="badge-text">
                            <h4 className='h4-xs'>Only</h4>
                            <h4 className='h3-lg'>PKR 599</h4>
                        </div>
                    </div>
                  </div>
                </Col>

                <Col lg={5}>
                  <div className="hero-text text-center">
                    <h1 className="text-white">Juicy Beef Burger</h1>
                    <h2 className="text-white">Loaded with Cheese & Bacon</h2>
                    <p className="text-white pt-2 pb-4">Sink your teeth into our mouthwatering beef patty stacked with melted cheese, crispy bacon, fresh lettuce, and our signature smoky sauce — a true flavor explosion in every bite.</p>
                    <Link to="/" className="btn order-now">Order Now!</Link>
                  </div>
                </Col>
            </Row>
        </Container>
    </section>   
  )
}

export default Section1
