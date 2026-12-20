import { Pagination, Autoplay, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import axios from 'axios';
import { useEffect, useState } from 'react';

export default function Gategories() {
    const [categories, setCategories] = useState([]);

    async function getGategories() {
        try {
            const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/categories');
            setCategories(data.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getGategories();
    }, []);

    return (
        <Swiper
            modules={[Pagination, Autoplay, A11y]}
            spaceBetween={20}
            slidesPerView={5}
            loop={categories.length > 0}
            autoplay={{ delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            speed={600}
            // pagination={{ clickable: true }}
            breakpoints={{
                0: { slidesPerView: 2, spaceBetween: 10 },
                576: { slidesPerView: 3, spaceBetween: 15 },
                992: { slidesPerView: 5, spaceBetween: 20 },
            }}
            className="p-5"
        >
            {/* <h5 className='position-absolute top-0 start-0 mt-3 text-success border border-bottom border-2 border-success p-2 rounded-5 bg-success-subtle shadow-lg'>All Categories We have:</h5> */}
            {categories.map((item) => (
                <SwiperSlide key={item._id}>
                    <img
                        src={item.image}
                        alt={item.name}
                        className="w-100 rounded-3"
                        style={{ height: 250, objectFit: 'cover' }}
                    />
                    <p className="text-center text-dark fw-semibold mt-2 mb-0">{item.name}</p>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}