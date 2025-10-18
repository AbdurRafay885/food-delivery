import React from 'react'
import { Container, Row, Carousel } from 'react-bootstrap';
import Author1 from  "../../assets/blog/author1.jpeg";
import Author2 from  "../../assets/blog/author2.jpeg";
import Author3 from  "../../assets/blog/author3.jpeg";
import Author4 from  "../../assets/blog/author4.jpeg";

function Section5() {
    return (
        <section className='blog-section'>
            <Container>
                <Row>
                    <h2>Reviews</h2>
                    <Carousel>

                        <Carousel.Item>
                            <Carousel.Caption>
                                <div className="author-img">
                                    <img src={Author1} className="img-fluid" alt="Author-1" />
                                </div>
                                <p>
                                    " The food always arrives hot and fresh — just like it’s straight out of the kitchen. I love how simple the app is to use, and the delivery is consistently quick. Great service overall! "
                                </p>
                                <div className="item-rating mb-2">
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                </div>
                                <h5>BY MICHAEL CARTER</h5>
                            </Carousel.Caption>
                        </Carousel.Item>

                        <Carousel.Item>
                            <Carousel.Caption>
                                <div className="author-img">
                                    <img src={Author2} className="img-fluid" alt="Author-2" />
                                </div>
                                <p>
                                    " One of the best food ordering experiences I’ve had. The BBQ platter I ordered was full of flavor, well-packed, and arrived right on time. Will definitely order again. "
                                </p>
                                <div className="item-rating mb-2">
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                </div>
                                <h5>BY JAMES ROBINSON</h5>
                            </Carousel.Caption>
                        </Carousel.Item>

                        <Carousel.Item>
                            <Carousel.Caption>
                                <div className="author-img">
                                    <img src={Author3} className="img-fluid" alt="Author-3" />
                                </div>
                                <p>
                                    " Such a smooth experience! I ordered pasta and cheesy fries, and both were packed with flavor. The delivery was quick, and I even got a discount through the app. "
                                </p>
                                <div className="item-rating mb-2">
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                </div>
                                <h5>BY EMILY WATSON</h5>
                            </Carousel.Caption>
                        </Carousel.Item>

                        <Carousel.Item>
                            <Carousel.Caption>
                                <div className="author-img">
                                    <img src={Author4} className="img-fluid" alt="Author-4" />
                                </div>
                                <p>
                                    " Tried the Mandi and the club sandwich — both were full of flavor and great portion sizes. Everything was fresh and well-prepared. Will be ordering again soon. "
                                </p>
                                <div className="item-rating mb-2">
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                    <i className="bi bi-star-fill"></i>
                                </div>
                                <h5>BY DANIEL THOMPSON</h5>
                            </Carousel.Caption>
                        </Carousel.Item>

                    </Carousel>
                </Row>
            </Container>
        </section>
    )
}

export default Section5
