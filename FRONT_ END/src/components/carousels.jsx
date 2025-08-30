import Carousel from 'react-bootstrap/Carousel';
import React from 'react';  
import '../css/carousels.css'


function DarkVariantExample() {
  return ( 
    <Carousel data-bs-theme="dark" style={{marginTop:"56px",marginBottom:"20px"}}>
      <Carousel.Item>
        <a href="https://ibb.co/Xr6QK3dJ"><img src="https://i.ibb.co/B5vpQr7s/10746656-4549214.jpg" alt="Untitled-design-1" border="0" /></a>
        <Carousel.Caption>
          <h5></h5>
          <p></p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <a href="https://ibb.co/NdzP1mqg"><img src="https://i.ibb.co/W41wDPXN/8719918-3983537.jpg" alt="8719918-3983537" border="0" /></a>
        <Carousel.Caption>
          <h5></h5>
          <p></p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <a href="https://ibb.co/FLvXqk5C"><img src="https://i.ibb.co/gL1dFbSh/7333505-3609477-1.jpg" alt="7333505-3609477-1" border="0" /></a>
        <Carousel.Caption>
          <h5></h5>
          <p>
            
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default DarkVariantExample;
