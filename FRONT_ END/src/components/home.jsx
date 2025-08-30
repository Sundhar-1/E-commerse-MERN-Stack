import React from 'react'
import useFetch from './cutom-hook/useFetch';
import Mens from './mens';
import Womens from './womens';
import Carousel from './carousels';
const home = () => {


  let {products} = useFetch("http://localhost:4000/products/");
  return (
    <div>
      <Carousel/>
      <Womens/><hr/>
      <Mens/>
    </div>
  )
};

export default home