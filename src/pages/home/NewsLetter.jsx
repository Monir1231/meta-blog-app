import React from 'react'
import NewsLetterImg from '../../assets/news-letter.png'

const NewsLetter = () => {
  return (
    <div className='my-16 bg-no-repeat w-full bg-cover rounded-md' style={{backgroundImage: `url(${NewsLetterImg})`}}>
        <div className='py-12  bg-black/40 flex items-center justify-center text-center h-full rounded-md'>
            <div>
                <h1 className=' text-2xl font-bold text-white'>Sing Up for Newsletter</h1>
                <p className=" py-3 text-lg text-white">Get the latest news,update and offers straight to your index</p>
                <button className=' bg-white hover:bg-secondary hover:text-white text-black font-bold py-2 px-4 rounded-md hover:transition-all hover:duration-300 '>Sing Up</button>
            </div>
        </div>
    </div>
  )
}

export default NewsLetter