import React from "react";
import "./index.css"; // your CSS file

const Carousel = ({ title, images }) => {
  return (
    <div className="support-orgs-carousel">
      <h3 className="section-subtitle">{title}</h3>
      <div
        className="carousel-track"
        style={{ animationDuration: `${images.length * 5}s` }} // auto speed
      >
        {images.concat(images).map((img, i) => (
          <img key={i} src={img} alt={`${title} ${i + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
