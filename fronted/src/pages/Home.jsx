import React from 'react'
import Navbar from '../component/Navbar'
import { listingDataContext } from '../context/ListingContext'
import { useContext } from 'react'
import Card from '../component/Card'
import Footer from '../component/Footer'
const Home = () => {
  let {listingData,setListingData,newListingData}=useContext(listingDataContext)
  return (
    <div>
        <Navbar/>
      <div className='w-[100vw] flex items-center justify-center gap-[25px] flex-wrap mt-8 md:mt-12'>
  {newListingData && newListingData.map((list) => (
    <Card 
      key={list._id}  // ✅ add key
      title={list.title} 
      landMark={list.landMark} 
      city={list.city} 
      image1={list.image1} 
      image2={list.image2} 
      image3={list.image3} 
      rent={list.rent} 
      id={list._id} 
      ratings={list.ratings}
    />
  ))}
</div>
<Footer/>



    </div>
  )
}

export default Home