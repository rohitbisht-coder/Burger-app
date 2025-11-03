import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Burger from "../../assets/hero/hero-2.png"
import { Link } from "react-router-dom"
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export const Main = () => {
  

    useGSAP(()=>{

const heartbeatTimeline = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
heartbeatTimeline
  .to('.h3_lg', { scale: 1.2, duration: 0.3, ease: 'power1.inOut' })
  .to('.h3_lg', { scale: 1, duration: 0.6, ease: 'power1.inOut' });
    })
      
      
    return (
        <section className='hero_section' style={{ height: "1000px" }}>
            <Container>
                <Row>
                    <Col lg={7} className='mb-5 mb-lg-0'>
                        <div className="position-relative">
                            <img src={Burger} className="img-fluid" alt="Hero" />
                            <div className="price_badge">
                                <div className="badge_text">
                                    <h4 className="h4_xs">Only</h4>
                                    <h4 className="h3_lg">$6.99</h4>
                                </div>
                            </div>
                        </div>

                    </Col>
                    <Col lg={5}>
                        <div className='hero_text text-center'>
                            <h1 className='text-white ani'  >New Burger</h1>
                            <h2 className='text-white'>With Onion</h2>
                            <p className='text-white pt-2 pb-4'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolores sit error perspiciatis voluptatum sapiente odit iusto quas, rerum ipsa. Praesentium.
                            </p>
                            <Link to={'/'} className='btn order_now'>Order Now</Link>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}
