import React from 'react'
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function Section6() {
  return (
    <section className='contact-section'>
       <Container>
          <Row className='justify-content-center'>
             <Col sm={8} className='text-center'>

                <h4>Fast. Fresh. Reliable.</h4>
                <h2>Your Meal at Your Door in 30 Minutes!</h2>
                <p>Craving something delicious? We promise lightning-fast delivery with piping hot meals at your doorstep — because hunger shouldn’t have to wait</p>

                <Link to="/" className='btn btn_red px-4 py-2 rounded-0'>UAN: <strong>111-456-999
                </strong></Link>
                <Link to="/" className='btn btn_red px-4 py-2 rounded-0'>Email: <strong>info@foodhunter.com
                </strong></Link>
             </Col>
          </Row>
       </Container>
    </section>
  )
}

export default Section6
