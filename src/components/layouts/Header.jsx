import React, { useState } from 'react'
import {Container,Nav,Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {useGSAP} from "@gsap/react";
import logo from '../../assets/logo/logo.png';
import '../../styles/Header.css';
import gsap from 'gsap';
export const Header = () => {
  const [nav ,setNav] = useState(false)
  const changeValueOnScroll = ()=>{
    if(window.scrollY >= 85){
      setNav(true)
    }else{
      setNav(false)
    }
  }

  useGSAP(()=>{
    gsap.fromTo(
      ".animation", 
      {
        y: -100,  
        opacity: 0, 
      }, 
      {
        y: 0,  
        opacity: 1, 
        delay:.6, 
        duration: 1.5, 
        stagger: 0.2,  
        ease: "power4.out",
      })
  },[])
 
  window.addEventListener('scroll',changeValueOnScroll)
  return (
    <header>
    <Navbar collapseOnSelect expand="lg"  className={`${nav ? "sticky":""}`}>
      <Container>
        <Navbar.Brand className='animation'  ><Link to={'/'} className={'logo'}><img src={logo} alt='brand logo' className='img-fluid'/></Link></Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
            <a  href='#about' className=' nav-link' >About</a>
            <a  href='#menu' className=' nav-link' >Our Menu</a>
            <a  href='#shop' className=' nav-link' >Shop</a>
            <a  href='#blog' className=' nav-link' >Blog</a>
            <a  href='#contact' className=' nav-link' >Contact</a>
            <Nav.Link as={Link} to={'#cart'} ><div className='cart'><i className="bi bi-handbag-fill fs-5"></i> <em className='roundpoint'>3</em></div></Nav.Link>  
          </Nav>
        
        </Navbar.Collapse>
      </Container>
    </Navbar>
</header>
  )
}
