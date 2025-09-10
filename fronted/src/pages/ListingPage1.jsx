import React, { useContext } from 'react'
import { FaArrowLeftLong } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import { listingDataContext } from '../context/ListingContext';

function ListingPage1() {
    let navigate = useNavigate();

    let {
        title, setTitle,
  description, setDescription,
  frontEndImage1, setFrontEndImage1,
  frontEndImage2, setFrontEndImage2,
  frontEndImage3, setFrontEndImage3,
  backEndImage1, setBackEndImage1,
  backEndImage2, setBackEndImage2,
  backEndImage3, setBackEndImage3,
  rent, setRent,
  city, setCity,
  landmark, setLandmark,
  category, setCategory,
    }=useContext(listingDataContext)

    // Image1
const handleImage1 = (e) => {
    let file = e.target.files[0];
    setBackEndImage1(file);
    setFrontEndImage1(URL.createObjectURL(file));
};

// Image2
const handleImage2 = (e) => {
    let file = e.target.files[0];
    setBackEndImage2(file);
    setFrontEndImage2(URL.createObjectURL(file));
};

// Image3
const handleImage3 = (e) => {
    let file = e.target.files[0];
    setBackEndImage3(file);
    setFrontEndImage3(URL.createObjectURL(file));
};


    return (
        <div className="w-full h-[100vh] bg-white flex items-start justify-center relative overflow-auto py-10">
            <form
                action=""
                className="max-w-[900px] w-[90%] flex flex-col gap-6 bg-white p-8 rounded-xl shadow-lg border border-gray-200" onSubmit={(e)=>{e.preventDefault()
                     navigate("/listingpage2")}}
            >
                {/* Back Button */}
                <div
                    className="w-[50px] h-[50px] bg-red-500 cursor-pointer absolute top-6 left-6 rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition"
                    onClick={() => navigate("/")}
                >
                    <FaArrowLeftLong className="w-[24px] h-[24px] text-white" />
                </div>

                {/* Header */}
                <div className="w-full text-center">
                    <h2 className="text-[26px] font-bold text-[#f14242]">Set Up Your Home</h2>
                </div>

                {/* Title */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="title" className="text-[18px] font-medium">Title</label>
                    <input
                        type="text"
                        id="title"
                        className="w-full h-[45px] border border-gray-400 rounded-lg text-[16px] px-4 focus:outline-none focus:ring-2 focus:ring-red-400" onChange={(e)=>setTitle(e.target.value)} value={title}
                        required
                    />
                </div>

                {/* Description */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="des" className="text-[18px] font-medium">Description</label>
                    <textarea
                        id="des"
                        className="w-full h-[120px] border border-gray-400 rounded-lg text-[16px] px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-red-400"
                        required onChange={(e)=>setDescription(e.target.value)} value={description}
                    ></textarea>
                </div>

                {/* Image Upload 1 */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="image1" className="text-[18px] font-medium">Image 1</label>
                    <input
                        type="file"
                        id="image1"
                        className="block w-full text-sm text-gray-700 
                                   file:mr-4 file:py-2 file:px-4 
                                   file:rounded-lg file:border-0 
                                   file:text-sm file:font-semibold 
                                   file:bg-[#f14242] file:text-white 
                                   hover:file:bg-red-600 cursor-pointer"
                        required
                        onChange={handleImage1}
                    />
                </div>

                {/* Image Upload 2 */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="image2" className="text-[18px] font-medium">Image 2</label>
                    <input
                        type="file"
                        id="image2"
                        className="block w-full text-sm text-gray-700 
                                   file:mr-4 file:py-2 file:px-4 
                                   file:rounded-lg file:border-0 
                                   file:text-sm file:font-semibold 
                                   file:bg-[#f14242] file:text-white 
                                   hover:file:bg-red-600 cursor-pointer"
                        required onChange={handleImage2}
                    />
                </div>

                {/* Image Upload 3 */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="image3" className="text-[18px] font-medium">Image 3</label>
                    <input
                        type="file"
                        id="image3"
                        className="block w-full text-sm text-gray-700 
                                   file:mr-4 file:py-2 file:px-4 
                                   file:rounded-lg file:border-0 
                                   file:text-sm file:font-semibold 
                                   file:bg-[#f14242] file:text-white 
                                   hover:file:bg-red-600 cursor-pointer"
                        required onChange={handleImage3}
                    />
                </div>

                {/* Rent */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="rent" className="text-[18px] font-medium">Rent</label>
                    <input
                        type="number"
                        id="rent"
                        className="w-full h-[45px] border border-gray-400 rounded-lg text-[16px] px-4 focus:outline-none focus:ring-2 focus:ring-red-400"
                        required onChange={(e)=>setRent(e.target.value)} value={rent}
                    />
                </div>

                {/* City */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="city" className="text-[18px] font-medium">City</label>
                    <input
                        type="text"
                        id="city"
                        className="w-full h-[45px] border border-gray-400 rounded-lg text-[16px] px-4 focus:outline-none focus:ring-2 focus:ring-red-400"
                        required onChange={(e)=>setCity(e.target.value)} value={city}
                    />
                </div>

                {/* Landmark */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="landmark" className="text-[18px] font-medium">Landmark</label>
                    <input
                        type="text"
                        id="landmark"
                        className="w-full h-[45px] border border-gray-400 rounded-lg text-[16px] px-4 focus:outline-none focus:ring-2 focus:ring-red-400"
                        required  onChange={(e)=>setLandmark(e.target.value)} value={landmark}
                    />
                </div>

                {/* Submit Button */}
                <button
                    className='mt-4 px-[60px] py-[12px] bg-[#f14242] text-white text-[18px] rounded-lg self-center shadow-md hover:bg-red-600 transition'
                >
                    Next
                </button>

            </form>
        </div>
    );
}

export default ListingPage1;

