import React from 'react';
import Banner from '../Banner/Banner';


function LostBanner({answer}) {
  return (
    <Banner status="sad">
      <div>
        <p>
          <strong>Sorry!</strong> you're lame and the answer is
          <strong>&nbsp;{answer}</strong>
        </p>
      </div>
    </Banner>
  )
}

export default LostBanner;
