import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "../../styles/LandingPageMenu.css";
import { mockData } from "../../assets/data/MockData";
const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4,
    slidesToSlide: 4 
  },
  tablet: {
    breakpoint: { max: 1024, min: 768 },
    items: 3,
    slidesToSlide: 3 
  },
  mobile: {
    breakpoint: { max: 767, min: 464 },
    items: 2,
    slidesToSlide: 1 
  }
};

const Slider = () => {
  return (
    <div className="parent mt-4" style={{backgroundColor:"whitesmoke"}} >
    <h1>Our Menu</h1>
      <Carousel
        responsive={responsive}
        autoPlay={true}
        swipeable={true}
        draggable={true}
        showDots={true}
        infinite={true}
        partialVisible={false}
        transitionDuration={800}
      >
        {mockData.map((data, index) => {
          return (
            <div className="slider" key={index}>
            <div className="image_container">
            <img src={data.image} alt="movie" className="image" />
            </div>
              
              <p>{data.title}</p>
            </div>
          );
        })}
      </Carousel>
    </div>
  );
};
export default Slider;
