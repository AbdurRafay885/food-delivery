import React from 'react'
import { Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function Cards({ image, rating, title, description, price, renderRatingIcons }) {
  return (
      <Col sm={6} lg={4} xl={3} className="mb-4">
         <Card className="overflow-hidden">

          <div className="overflow-hidden">
            <Card.Img variant="top" src={image} />
          </div>

          <Card.Body>

            <div className="d-flex align-items-center justify-content-between">
              <div className="item-rating">{renderRatingIcons(rating)}</div>
              <div className="favourite">
                <i className="bi bi-heart"></i>
              </div>
            </div>

            <Card.Title>{title}</Card.Title>
            <Card.Text>{description}</Card.Text>

            <div className="d-flex align-items-center justify-content-between">
            <div className="menu-price">
              <h5 className="mb-0">PKR {price}</h5>
            </div>

            <div className="add-to-cart">
              <Link to="/">
                <i className="bi bi-bag me-2"></i>
                Add To Cart
              </Link>
            </div>

          </div>
          </Card.Body>
        </Card>
      </Col>
  )
}

export default Cards