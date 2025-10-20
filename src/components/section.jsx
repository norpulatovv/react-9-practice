import React from 'react'
import logo1 from "../assets/Picture.png"


const section = ({ img, title, text, price }) => {
    return (
        <div className='w-[400px] h-[580px] rounded-[30px] bg-[#CBCBCB] border-[2px] border-b-[8px] border-s-[#727272] flex items-center flex-col'>
            <img className='pt-[25px]' src={img} alt="" />
            <h1 className='text-[#000000] text-[18px] pt-[25px] pb-[5px] font-semibold'>{title}</h1>
            <h1 className='text-[#000000] text-[18px] font-semibold pb-[15px]'>{price}</h1>
            <p className='text-[#000000] text-[16px] font-normal w-[300px] pb-[15px]'>{text}</p>
            <button className='w-[345px] h-[75px] rounded-[30px] border-[2px] text-[#282727] text-[18px]  font-normal border-s-[#727272] border-b-[8px] bg-[#A5A5A5]]'>Add to cart</button>
        </div>
    )
}

export default section
