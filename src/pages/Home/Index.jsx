import React from 'react'
import Heroslider from '../../pages/Home/Heroslider'
// import Specialdeal from '../../pages/Home/Specialdeal'
import Carrydream from '../../pages/Home/Carrydream'
import Newarrival from '../../pages/Home/Newarrival'
import Collection from '../../pages/Home/Collection'
import Bulkdeal from '../../pages/Home/Bulkdeal'
import Nacklaceset from '../../pages/Home/Nacklaceset'
import Allproductimage from '../../pages/Home/Allproductimage'
import Handwere from '../../pages/Home/Handwere'
import Earrings from '../../pages/Home/Earrings'
import BangleSet from '../../pages/Home/Bangle'
import Traditional from '../../pages/Home/Traditional'
import Chainpendent from '../../pages/Home/Chainpendent'
import Dealoftheday from '../../pages/Home/Dealoftheday'
// import Dropearring from '../../pages/Home/Dropearring'
import Juda from '../../pages/Home/Juda'
import Menbracelet from '../../pages/Home/Menbracelet'
import Sareepin from '../../pages/Home/Sareepin'
// import RecentlyViewed from '../../pages/Home/RecentlyViewed'
import CustomerTestimonials from '../../pages/Home/CustomerTestimonials'
import FingerRing from '../../pages/Home/FingerRing'

function Index() {
  return (
    <div>
      <Heroslider/>
      {/* <Specialdeal/> */}
      <Carrydream/>
      {/* <Newarrival/> */}
      <Collection/>
      <Bulkdeal/>
      <Nacklaceset/>
      <Allproductimage/>
      <Handwere/>
      <Earrings/>
      <FingerRing/>
      <BangleSet/>
      <Traditional/>
      <Chainpendent/>
      {/* <Dealoftheday/> */}
      {/* <Dropearring/> */}
      <Juda/>
      <Menbracelet/>
      <Sareepin/>
      {/* <RecentlyViewed/> */}
      <CustomerTestimonials/>
    </div>
  )
}

export default Index
