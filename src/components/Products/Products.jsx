import './Products.css'
import axios from "axios"
import { useEffect, useState, useContext } from "react"
import Loader from '../Loader/Loader'
import { Link } from 'react-router-dom'
import { cartContext } from '../../Context/CartContext'
import toast from 'react-hot-toast'
import Categories from '../Gategories/Gategories'

export default function Products() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)

    let { addProductToCart } = useContext(cartContext)
    async function addProductItem(id) {
        let response = await addProductToCart(id)
        console.log('response', response);
        if (response.data.status == 'success') {
            toast.success(response.data.message)
        }
        else {
            toast.error(response.data.message)
        }
    }

    async function getProducts() {
        await axios.get('https://ecommerce.routemisr.com/api/v1/products')
            .then((response) => {
                console.log('Response :', response)
                setProducts(response.data.data)
                setLoading(false)
            })
            .catch((error) => {
                console.log(error.response)
                setLoading(false)
            })
    }


    useEffect(() => {
        getProducts()
    }, [])


    return (
        <section className="py-3 py-md-5">
            {
                <Categories/>
            }
            {
                !loading ?
                    <div className="container">
                        <h2 className="display-5 mb-4 text-center">Latest Products</h2>
                        <hr className="w-50 mx-auto mb-5 border-dark-subtle" />

                        <div className="row gy-4 gx-2">
                            {products.map((product) => (
                                <div className="col-12 col-md-4 col-lg-3 col-xl-2 rounded-5 p-2 pro-card h-100 style" key={product._id}>
                                    <Link to={`/productDetails/${product.id}`} className='text-decoration-none'>
                                        <article className="card border-0 bg-transparent h-100 pb-2 border p-2">
                                            <figure className="card-img-top mb-3 overflow-hidden">
                                                <img
                                                    className="img-fluid w-100"
                                                    loading="lazy"
                                                    src={product.imageCover}
                                                    alt={product.title} />
                                            </figure>

                                            <div className="card-body m-0 p-0">
                                                <span className="d-inline-flex px-2 py-1 text-success bg-success-subtle border border-success-subtle rounded-2 mb-3">
                                                    {product.category?.name}
                                                </span>
                                                <p className="text-black m-0">
                                                    {product.title.split(' ').slice(0, 3).join(' ')}
                                                </p>
                                            </div>

                                            <div className="card-footer border-0 bg-transparent p-0 mt-3 d-flex justify-content-between">
                                                <span>{product.price} EGP</span>
                                                <span>
                                                    <i className="fa-solid fa-star text-warning"></i> {product.ratingsAverage}
                                                </span>
                                            </div>
                                        </article>
                                    </Link>
                                    <button className='btn btn-success text-white p-2 my-2 w-100' onClick={() => { addProductItem(product.id) }}>Add To Cart</button>
                                </div>
                            ))}
                        </div>
                    </div>
                    : <Loader />
            }
        </section>
    )
}