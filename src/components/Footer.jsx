import { useEffect, useState } from 'react';
import Button from './Button';


export const Footer = () => {

    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.pageYOffset > 500) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    }

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        })
    }

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => {
            window.removeEventListener("scroll", toggleVisibility);
        }
    }, []);

    return (
        <div className='w-full'>

            <footer className='flex justify-between items-center botton-0 py-3 px-8 text-sm font-light' style={{ borderTop: '1px solid black' }}>

                <h1 className='font-bold text-xl'>
                    Electro<i className='text-pink-700'>X</i>
                </h1>
                <div className=' mt-2 cursor-pointer text-sm bg-red-500'>
                    {isVisible && (
                        <div
                            onClick={() => scrollToTop()}
                        >
                            <Button />
                        </div>
                    )}
                </div>
                {/* <p>By <a href='https://silviajcn.vercel.app/' target='_blank' rel='noreferrer' className='font-semibold'>Silvi</a> 💚</p> */}
                <div>
                    <p>By <a href='https://abdulrehman-2004.netlify.app/' target='_blank' rel='noreferrer' className='font-semibold'>Abdul Rehman</a></p>
                    <span className='text-black'>merndev2004@gmail.com</span>
                </div>
            </footer>
        </div>
    )
};