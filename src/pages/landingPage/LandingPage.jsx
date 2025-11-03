import React, { useRef, useState } from 'react'
import {Container,Nav,Navbar,Row, Col  } from 'react-bootstrap';
import { Link } from "react-router-dom"
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { BurgerModel } from '../../components/layouts/BurgerModel'
import Layout from '../../components/layouts/Layout'
import logo from "../../assets/logo/logo.png"
import { TextPlugin } from 'gsap/all'
import CategoryCarousel from './LandingPageMenu'
const LandingPage = () => {
  const [nav ,setNav] = useState(false)
    const changeValueOnScroll = ()=>{
      if(window.scrollY >= 85){
        setNav(true)
      }else{
        setNav(false)
      }
    }

  gsap.registerPlugin(TextPlugin);
  const h1Ref = useRef(null);
  const h2Ref = useRef(null)
  useGSAP(() => {
    gsap.from([h1Ref.current, h2Ref.current], {
      y: -150,
      opacity: 0,
      rotation: "random(-80, 80)",
      duration: 2,
      ease: "bounce.out",
      stagger: 0.15,
    });

    gsap.to(h1Ref.current,{
      duration:2,
      text:"New Burger",
      delay:3,
    })
    gsap.to(h2Ref.current,{
      duration:2,
      text:"With Onion",
      delay:4,
    })

    gsap.from(".model_animation", {
      y: -200,
      opacity: 0,
      duration: 2,
      ease: "bounce.out",
    });
  })
  window.addEventListener('scroll',changeValueOnScroll)

  return (
    <>
    <header>
        <Navbar collapseOnSelect expand="lg"  className={`${nav ? "sticky":""}`}>
          <Container>
            <Navbar.Brand className='animation'  ><Link to={'/'} className={'logo'}><img src={logo} alt='brand logo' className='img-fluid'/></Link></Navbar.Brand>
            <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          </Container>
          <Link to={'/home'} className='btn order_now'>Countinue to web</Link>
        </Navbar>
    </header>
    <Layout>
      <section className='hero_section'>
        <Container>
          <Row>
            <Col lg={6} className=' mb-lg-0 align-item-center model_animation'>
              <div className="position-relative" style={{ top: "-20%" }}>
                <Canvas style={{ position: "relative", height: "60vh" }} >
                  <Environment preset={'warehouse'} />
                  <OrbitControls enableZoom={false} dr enablePan={true} autoRotate={true} rotateSpeed={0.4} />
                  <BurgerModel />
                  <ambientLight />
                </Canvas>
              </div>

            </Col>
            <Col lg={4}>

              <div className='hero_text text-center'>
                <h1 className='text-white ani' ref={h1Ref} >Welcome To</h1>
                <h2 className='text-white' ref={h2Ref}>Tasty Burger</h2>

                <Link to={'/home'} className='btn order_now'>Order Now</Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <CategoryCarousel/>
    </Layout>
    </>
  )
}

export default LandingPage