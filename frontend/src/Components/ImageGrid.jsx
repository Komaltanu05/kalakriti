import React from 'react'
import image1 from '/featuredImages/image1.jpeg'
import image2 from '/featuredImages/image2.jpeg'
import image3 from '/featuredImages/image3.jpeg'
import image4 from '/featuredImages/image4.jpeg'
import image5 from '/featuredImages/image5.jpeg'
import image6 from '/featuredImages/image6.jpeg'
import image7 from '/featuredImages/image7.jpeg'
import image8 from '/featuredImages/image8.jpeg'
import image9 from '/featuredImages/image9.jpeg'
import image10 from '/featuredImages/image10.jpeg'
function ImageGrid() {
  return (
    <>
    <hr/>
        <h2 className="text-center">FEATURED IMAGES</h2>
          <div className="row m-3 p-2" >
              <img className='col mb-3' src={image1} alt="image" width={50}/>
              <img className='col mb-3' src={image2} alt="image" width={50}/>
              <img className='col mb-3' src={image3} alt="image" width={50}/>
              <img className='col mb-3' src={image4} alt="image" width={50}/>
              <img className='col mb-3' src={image5} alt="image" width={50}/>
              <img className='col mb-3' src={image6} alt="image" width={50}/>
              <img className='col mb-3' src={image7} alt="image" width={50}/>
              <img className='col mb-3' src={image8} alt="image" width={50}/>
              <img className='col mb-3' src={image9} alt="image" width={50}/>
              <img className='col mb-3' src={image10} alt="image" width={50}/>
        </div>
    </>
  )
}

export default ImageGrid