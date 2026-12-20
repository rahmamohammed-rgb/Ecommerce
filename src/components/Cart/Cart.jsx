import { useNavigate, NavLink } from "react-router-dom"
import { cartContext } from "../../Context/CartContext"
import { useContext, useEffect, useState } from "react"

export default function Cart() {
    let [product, setProduct] = useState([]);
    let { getProductToCart, deleteProductFromCart, updateProductInCart } = useContext(cartContext);
    let { cartNum } = useContext(cartContext);
    let [totalPrice, setTotalPrice] = useState(0);
    let [cartID, setCartId] = useState('');
    let navigate = useNavigate();

    async function getProduct() {
        let response = await getProductToCart();
        console.log('response', response.data.data);
        setProduct(response.data.data.products);
        setTotalPrice(response.data.data.totalCartPrice);
        setCartId(response.data.data._id);
        console.log(cartID);
    }

    async function deleteProduct(id) {
        console.log(id);
        let { data } = await deleteProductFromCart(id);
        setProduct(data?.data.products);
        setTotalPrice(data.data.totalCartPrice);
    }

    async function updateProduct(id, count) {
        let response = await updateProductInCart(id, count);
        setProduct(response.data.data.products);
        setTotalPrice(response.data.data.totalCartPrice);
    }

    useEffect(() => { getProduct() }, [])

    return <>
        <section className="h-100 h-custom" style={{ backgroundColor: '#eee' }}>
            <div className="container py-5 h-100">
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col">
                        <div className="card">
                            <div className="card-body p-4">
                                <div className="row">
                                    <div className="col-lg-7">
                                        <h5 className="mb-3"><NavLink to="/products" className="text-body"><i className="fas fa-long-arrow-alt-left me-2" />Continue shopping</NavLink></h5>
                                        <hr />
                                        <div className="d-flex justify-content-between align-items-center mb-4">
                                            <div>
                                                <p className="mb-1">Shopping cart</p>
                                                <p className="mb-0">You have {cartNum} items in your cart</p>
                                            </div>
                                        </div>

                                        {product.map((item) => (
                                            <div className="card mb-3" key={item.product.id}>
                                                <div className="card-body py-3">
                                                    <div className="d-flex justify-content-between align-items-center gap-3">

                                                        <div className="d-flex align-items-center flex-grow-1" style={{ minWidth: 0 }}>
                                                            <img src={item.product.imageCover} className="img-fluid rounded-3" alt={item.product.title} style={{ width: 65 }} />
                                                            <div className="ms-3">
                                                                <h5 className="mb-1" title={item.product.title}>
                                                                    {item.product.title.split(' ').slice(0, 3).join(' ')}
                                                                </h5>
                                                                <p className="small text-muted mb-0">{item.product.brand?.name}</p>
                                                            </div>
                                                        </div>

                                                        <div className="d-flex align-items-center gap-3 flex-shrink-0">
                                                            <div className="d-flex align-items-center gap-2">
                                                                <button className="btn btn-sm btn-light border px-2 py-0" onClick={() => (updateProduct(item.product.id, item.count - 1))}>
                                                                    <i className="fa-solid fa-minus" />
                                                                </button>
                                                                <span className="fw-bold text-center" style={{ minWidth: 24 }}>{item.count}</span>
                                                                <button className="btn btn-sm btn-light border px-2 py-0" onClick={() => updateProduct(item.product.id, item.count + 1)}>
                                                                    <i className="fa-solid fa-plus" />
                                                                </button>
                                                            </div>

                                                            <h5 className="mb-0 text-nowrap" style={{ minWidth: 80 }}>{item.price} EGP</h5>

                                                            <button className="btn btn-link text-danger p-0" onClick={() => deleteProduct(item.product.id)}>
                                                                <i className="fas fa-trash-alt" />
                                                            </button>
                                                        </div>

                                                    </div>
                                                </div>
                                            </div>
                                        ))}

                                    </div>
                                    <div className="col-lg-5">
                                        <div className="card bg-warning text-white rounded-3">
                                            <div className="card-body">
                                                <div className="d-flex justify-content-between align-items-center mb-4">
                                                    <h5 className="mb-0">Card details</h5>
                                                </div>
                                                <p className="small mb-2 text-white-50">Card type</p>
                                                <a href="#!" type="submit" className="text-white"><i className="fab fa-cc-mastercard fa-2x me-2" /></a>
                                                <a href="#!" type="submit" className="text-white"><i className="fab fa-cc-visa fa-2x me-2" /></a>
                                                <a href="#!" type="submit" className="text-white"><i className="fab fa-cc-amex fa-2x me-2" /></a>
                                                <a href="#!" type="submit" className="text-white"><i className="fab fa-cc-paypal fa-2x" /></a>
                                                <hr className="my-4" />
                                                <div className="d-flex justify-content-between mb-4">
                                                    <p className="mb-2 text-white">Total(Incl. taxes)</p>
                                                    <p className="mb-2 text-white">{totalPrice} EGP</p>
                                                </div>
                                                <button type="button" data-mdb-button-init data-mdb-ripple-init className="btn bg-warning-subtle text-warning btn-outline-warning shadow-sm btn-block btn-lg" onClick={() => navigate(`/checkout/${cartID}`)}>
                                                    <div className="d-flex justify-content-between">
                                                        <span>{totalPrice} EGP</span>
                                                        <span>Checkout <i className="fas fa-long-arrow-alt-right ms-2" /></span>
                                                    </div>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
}