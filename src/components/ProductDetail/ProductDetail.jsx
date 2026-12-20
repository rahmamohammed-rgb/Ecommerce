import axios from "axios"
import { useContext, useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { cartContext } from "../../Context/CartContext"
import toast from "react-hot-toast"

export default function ProductDetail() {
    let { id } = useParams()
    const [productDetails, setDetails] = useState([])

    let { addProductToCart } = useContext(cartContext)
    async function addProductItem(id) {
        let response = await addProductToCart(id)
        console.log('response ', response)
        if (response.data.status == 'success') {
            toast.success(response.data.message)
        }
        else {
            toast.error(response.data.message)
        }
    }

    function getProductDetails() {
        axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
            .then((response) => {
                console.log(response.data.data);
                setDetails(response.data.data)
            })
            .catch((error) => { console.log(error.response) })
    }

    useEffect(() => { getProductDetails() }, [])

    return <div className="container py-5">
        <div className="row align-items-center gy-4">
            <div className="col-lg-4">
                <img
                    className="img-fluid rounded rounded-5"
                    src={productDetails?.imageCover}
                    alt={productDetails?.title} />
            </div>
            <div className="col-lg-8 p-4">
                <h1>{productDetails?.title}</h1>
                <p className="text-muted">{productDetails?.description}</p>
                <p className="text-muted">{productDetails?.category?.name}</p>
                <div className="d-flex justify-content-between my-2">
                    <span>{productDetails?.price} EGP</span>
                    <span>{productDetails?.ratingsQuantity}<i className="fas fa-star text-warning"></i></span>
                </div>
                <button className='btn bg-success text-white p-2 w-100 my-3' onClick={() => { addProductItem(productDetails.id) }}>Add To Cart</button>
            </div>
        </div>
    </div>
}