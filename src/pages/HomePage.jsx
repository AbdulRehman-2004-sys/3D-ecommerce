import { useContext, useEffect, useRef, useState } from 'react';
import { Card, Layout, ProductDetail } from '../components';
import { Context } from '../context';
import { GoToTop } from '../utils';
import { useLocation } from "react-router-dom";
import { data } from '../utils/routeData';
import Main from '../components/canvas/Main';
import gsap from "gsap";

export const HomePage = () => {
    const { current, setCurrent } = useContext(Context);
    const [clr, setClr] = useState();
    const location = useLocation();
    const context = useContext(Context);
    const title = useRef(null);
    const sub = useRef(null);

    GoToTop();

    useEffect(() => {
        const path = location.pathname;
        if (path === "/") {
            setCurrent('all')
        }
        if (path === "/laptops") {
            setCurrent('laptops')
        }
        if (path === "/tablets") {
            setCurrent('tablets')
        }
        if (path === "/cameras") {
            setCurrent('cameras')
        }
        if (path === "/headphones") {
            setCurrent('headphones')
        }
        if (path === "/phones") {
            setCurrent('phones')
        }
        if (path === "/accessories") {
            setCurrent('accessories')
        }

        // const map = {
        //     '/': 'all',
        //     '/laptops': 'laptops',
        //     '/tablets': 'tablets',
        //     '/cameras': 'cameras',
        //     '/headphones': 'headphones',
        //     '/phones': 'phones',
        //     '/accessories': 'accessories'
        // };
        // setCurrent(map[path]);
    }, [location.pathname]);

    useEffect(() => {
        gsap.timeline()
            .from(title.current, { opacity: 0, y: 20, duration: 1 })
            .from(sub.current, { opacity: 0, y: 20, duration: 1 });
    }, [current]);

    const renderView = () => {
        if (context.filteredItems?.length > 0) {
            return context.filteredItems.map((item) => (
                <Card key={item.id} item={item} />
            ));
        } else {
            return <p>No results found 😣</p>;
        }
    };

    return (
        <Layout>
            {/* Hero Section */}
            <div
                className="w-[95%] h-[60vh] sm:h-[70vh] bg-pink-700 rounded-2xl mb-8 relative mt-8 mx-auto"
                style={{ backgroundColor: clr }}
            >
                <div className="w-full h-full">
                    <Main clr={clr} setClr={setClr} />
                </div>

                {data.map((item, index) => {
                    if (item.label === current) {
                        return (
                            <div
                                key={index}
                                className="absolute inset-0 flex flex-col sm:flex-row justify-between items-start sm:items-center px-6 sm:px-10 py-6 gap-4"
                            >
                                <div className="z-50 w-[70%] md:w-[30%]">
                                    <h1 ref={title} className="title text-3xl md:text-6xl text-white font-extrabold">{item.title}</h1>
                                    <p ref={sub} className="sub text-sm md:text-md text-white mt-4">{item.sub}</p>
                                </div>

                                {item.label !== 'tablets' && item.label !== 'cameras' && (
                                    <div className="flex flex-row sm:flex-col gap-2 px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md z-50">
                                        {item.colors?.map((color, i) => (
                                            <div
                                                key={i}
                                                className="w-6 h-6 rounded-full cursor-pointer"
                                                style={{ backgroundColor: color }}
                                                onClick={() => setClr(color)}
                                            ></div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    }
                })}
            </div>

            {/* Page Title */}
            <h1 className="font-bold text-3xl sm:text-4xl mb-4 px-4 sm:px-0">
                Electro<i className="text-pink-600">X</i>
            </h1>

            {/* Search Box */}
            <form className="w-full sm:w-1/2 mb-8 px-4 sm:px-0">
                <input
                    type="text"
                    placeholder="Search product..."
                    className="border-2 rounded-lg w-full p-3"
                    onChange={(e) => context.setSearchByTitle(e.target.value)}
                />
            </form>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full max-w-screen-xl px-4 sm:px-0 mb-10">
                {renderView()}
            </div>

            <ProductDetail />
        </Layout>
    );
};
