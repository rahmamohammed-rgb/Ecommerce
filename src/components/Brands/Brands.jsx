import styles from './Brands.module.css'
import { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from '../Loader/Loader'

export default function Brands() {
    const [brands, setBrands] = useState([])
    const [loading, setLoading] = useState(true)

    async function getBrands() {
        await axios.get('https://ecommerce.routemisr.com/api/v1/brands')
            .then((response) => {
                console.log('Response :', response)
                setBrands(response.data.data)
                setLoading(false)
            })
            .catch((error) => {
                console.log(error.response)
                setLoading(false)
            })
    }

    useEffect(() => {
        getBrands()
    }, [])

    return <div className='bg-body-tertiary'>
        < div className="container py-5">
            <div className="row g-4">
                {!loading? brands.map((brand) => (
                    <div key={brand._id} className="col-12 col-sm-6 col-md-4 col-lg-3 text-center">
                        <div className={`card h-100 ${styles.brandCard}`}>
                            <div className={styles.brandImg}>
                                <img src={brand.image} className="card-img-top" alt={brand.name} />
                            </div>
                            <ul className="list-group list-group-flush">
                                <li className={`list-group-item ${styles.brandName}`}>{brand.name}</li>
                            </ul>
                        </div>
                    </div>
                ))
                :<Loader />                
                }

            </div>
        </div>
    </div>
}
