import React from "react";
import "./Card.css";

const Card = ({ img, name, stars }) => {
  return (
    <div className="ak">
      <div className="img">
        <img src={img} alt="" />
      </div>

      <div className="hd">
        <h1>{name}</h1>
      </div>

      <div className="star">
        {Array.from({ length: 5 }, (_, i) => (
          <i
            key={i}
            className={
              i < stars ? "fa-solid fa-star" : "fa-regular fa-star"
            }
          ></i>
        ))}
      </div>

      <div className="para">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>

      <div className="btns">
        <button className="bu w">read more</button>
        <button className="bu p">subscribe</button>
      </div>
    </div>
  );
};

export default Card;