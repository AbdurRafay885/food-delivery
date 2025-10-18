import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Delivery from "../../assets/about/delivery-bike.png";
import Quality from "../../assets/about/quality-food.png";
import Chefs from "../../assets/about/chef.png";

const aboutData = [
 {
    image: Quality,
    title: "High-Quality Ingredients",
    description: `We use only the finest, farm-fresh ingredients to ensure every dish bursts with flavor and nutrition.`,
  },
  {
    image: Chefs,
    title: "Skilled Chefs",
    description: `Our experienced chefs bring passion and precision to every plate, crafting meals that delight your taste buds.`,
  },
  {
    image: Delivery,
    title: "Speedy to Your Door",
    description: `Your cravings can't wait — we guarantee ultra-fast delivery so your meal arrives hot, fresh, and right on time.`,
  },
];

function Section2() {
  return (
    <>
    <section className="about-section">
        <Container>
            <Row>
                <Col lg={{span:8, offset:0}} className="content">
                   <h2>Enjoy Every Bite Together With Your Loved Ones</h2>
                   <p>
                    Sharing a delicious burger brings more than just flavor — it creates moments of laughter, joy, and connection. Experience the warmth of good food and even better company.
                   </p>
                   <p>Whether it's a weekend treat or a casual get-together, every bite becomes a memory worth savoring. Because the best meals aren't just about taste — they're about the people you share them with.
                   </p>
                    <Link to="/" className="btn btn_red order-now">Explore Our Amazing Menu</Link>
                </Col>
            </Row>
        </Container>
    </section>

    <section className="about-wrapper">
        <Container>
            <Row className="justify-content-md-center"> {aboutData.map((cardData, index) => (
                <Col md={6} lg={4} className="mb-4 mb-md-0" key={index}>
                    <div className="about-box text-center">
                    <div className="about-icon">
                        <img src={cardData.image} className="img-fluid" alt="icon" />
                    </div>
                    <h4>{cardData.title}</h4>
                    <p>{cardData.description}</p>
                    </div>
                </Col> 
            ))}     
            </Row>
        </Container>
    </section>
    </>
  )
}

export default Section2
