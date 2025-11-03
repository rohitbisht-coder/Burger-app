import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Cards } from "../../components/layouts/Cards";
import { Link } from "react-router-dom";
import { mockData } from "../../assets/data/MockData";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from 'gsap/src/ScrollTrigger';
import gsap from "gsap";

const renderRatingIcons = (rating) => {
  const stars = [];

  for (let i = 0; i < 5; i++) {
    if (rating > 0.5) {
      stars.push(<i key={i} className="bi bi-star-fill"></i>);
      rating--;
    } else if (rating > 0 && rating < 1) {
      stars.push(<i key={"half"} className="bi bi-star-half"></i>);
      rating--;
    } else {
      stars.push(<i key={`empty${i}`} className="bi bi-star"></i>);
    }
  }
  return stars;
};

export const MenuSection =()=> {  
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(()=>{
    gsap.from('.rightDiv_animation', {
      scrollTrigger: {
        trigger: '.rightDiv_animation',
        start: 'top 90%',
        end: 'top 20%',
        scrub: 3,
      },
      x: -100,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
    });

    gsap.from('.leftDiv_animation', {
      scrollTrigger: {
        trigger: '.leftDiv_animation',
        start: 'top 90%',
        end: 'top 20%',
        scrub: 3,
      },
      x: 100,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      delay: 0.3,
    });
  }, []);
 
  return (
    <section className="menu_section" id="menu">
      <Container>
        <Row>
          <Col lg={{ span: 8, offset: 2 }} className="text-center mb-5">
            <h2>OUR CRAZY BURGERS</h2>
            <p className="para">
              Aliquam a augue suscipit, luctus neque purus ipsum neque undo
              dolor primis libero tempus, blandit a cursus varius magna
            </p>
          </Col>
        </Row>
        <Row>
          {
            mockData.map((cardData, index) => (
            <Cards key={index}
              image={cardData.image}
              rating={cardData.rating}
              title={cardData.title}
              paragraph={cardData.paragraph}
              price={cardData.price}
              renderRatingIcons={renderRatingIcons}
            />
          ))}
        </Row>

        <Row className="pt-5">
          <Col sm={6} lg={5}>
            <div className="ads_box ads_img1 mb-5 mb-md-0 leftDiv_animation">
              <h4 className="mb-0">GET YOUR FREE</h4>
              <h5>CHEESE FRIES</h5>
              <Link to="/" className="btn btn_red px-4 rounded-0">
                Learn More
              </Link>
            </div>
          </Col>
          <Col sm={6} lg={7}>
            <div className="ads_box ads_img2 rightDiv_animation">
              <h4 className="mb-0">GET YOUR FRE</h4>
              <h5>CHEESE FRIES</h5>
              <Link to="/" className="btn btn_red px-4 rounded-0">
                Learn More
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

