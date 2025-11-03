import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Pizza from "../../assets/about/pizza.png"
import Salad from '../../assets/about/salad.png'
import Delivery from '../../assets/about/delivery-bike.png'
import ScrollTrigger from 'gsap/src/ScrollTrigger';

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
const mockData = [
    {
      image: Pizza,
      title: "Original",
      paragraph: `Porta semper lacus cursus, feugiat primis ultrice a ligula risus auctor an tempus feugiat dolor lacinia cubilia curae integer orci congue and metus integer primis in integer metus`,
    },
    {
      image: Salad,
      title: "Qualty Foods",
      paragraph: `Porta semper lacus cursus, feugiat primis ultrice a ligula risus auctor an tempus feugiat dolor lacinia cubilia curae integer orci congue and metus integer primis in integer metus`,
    },
    {
      image: Delivery,
      title: "Fastest Delivery",
      paragraph: `Porta semper lacus cursus, feugiat primis ultrice a ligula risus auctor an tempus feugiat dolor lacinia cubilia curae integer orci congue and metus integer primis in integer metus`,
    },
    // Add more mock data objects as needed
  ];

export const About = () => {
  gsap.registerPlugin(ScrollTrigger);
   useGSAP(()=>{
    gsap.from('.about_section ', {
      scrollTrigger: {
        trigger: '.about_section',
        start: 'top 100%',
        end: 'top 10%',
        scrub: 3,
      },
      x: -400,
      opacity: 0,
    
      ease: 'power2.inOut',
    }); 

    gsap.from('.animationtext ', {
      scrollTrigger: {
        trigger: '.animationtext',
        start: 'top 110%',
        end: 'top 90%',
        scrub: 3,
      },
      y: 300,
      opacity: 0,
      ease: 'power2.inOut',
    }); 
   })
    return (
        <>
        <section id='about' className='about_section'>
            <Container>
                <Col lg={{ span: 8, offset: 2 }} className='text-center' >
                    <h2>The Burger tastes better when you eat it with your family</h2>
                    <p>   Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nihil ratione sequi quo dolorem quia ut praesentium commodi ea cupiditate eius.
                    </p>
                    <a href='#menu' className='btn order_now btn_red'>Explore full menu</a>
                </Col>
            </Container>
        </section>

        <section className='about_wrapper'>
              <Container>
            <Row className='justify-content-md-center'>
                {mockData.map((data,index)=>{
                     return <Col md={6} lg={4} className='mb-2 mb-md-0 animate_div ' key={index} style={{opacity:'2'}}>
                      <div className="about_box text-center animationtext">
                  <div className="about_icon ">
                    <img
                      src={data.image}
                      className="img-fluid"
                      alt="icon"
                    />
                  </div>
                  <h4>{data.title}</h4>
                  <p>{data.paragraph}</p>
                </div>
                      </Col>
                })}
            </Row>
              </Container>
        </section>

        </>
    )
}
