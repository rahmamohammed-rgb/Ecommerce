import { NavLink } from 'react-router-dom'
import './Footer.css'
import amazon from '../../assets/images/amazon.jpg'
import american from '../../assets/images/american-express.webp'
import master from '../../assets/images/MasterCard_Logo.svg.webp'
import paypal from '../../assets/images/paypal.webp'

export default function Footer() {
    return <>
        <footer className="footer p-5 bg-body-tertiary">
            <h6 className="footer-title">Get the FreshCart app</h6>
            <p className="text-muted mb-3">
                We will send you a link, open it on your phone to download the app
            </p>

            <form className="footer-form d-flex flex-column flex-sm-row gap-3 pb-4"
                onSubmit={(e) => {
                    e.preventDefault()
                }}>
                <input type="email" name="email" className="form-control" placeholder="Email ..." aria-label="Email address" required />
                <button type="submit" className="btn btn-success text-white text-nowrap">
                    Share App Link
                </button>
            </form>

            <div className="container">
                <div className="footer-row row py-4 align-items-center gy-3">
                    <div className="col-12 col-lg-6 d-flex align-items-center flex-wrap gap-3">
                        <p className="text-black m-0">Payment Partners</p>
                        <div className="d-flex align-items-center gap-3">
                            <img src={amazon} alt="Amazon Pay" />
                            <img src={american} alt="American Express" />
                            <img src={paypal} alt="PayPal" />
                            <img src={master} alt="Mastercard" />
                        </div>
                    </div>

                    <div className="col-12 col-lg-6 d-flex align-items-center justify-content-lg-end flex-wrap gap-3">
                        <p className="text-black m-0">Get deliveries with FreshCart</p>
                        <NavLink to="" className="btn btn-dark d-flex align-items-center gap-2 px-3 py-1">
                            <i className="fa-brands fa-apple fs-4"></i>
                            <span className="text-start lh-1">
                                <small className="d-block" style={{ fontSize: '0.6rem' }}>Available on the</small>
                                <strong>App Store</strong>
                            </span>
                        </NavLink>
                        <NavLink to="" className="btn btn-dark d-flex align-items-center gap-2 px-3 py-1">
                            <i className="fa-brands fa-google-play fs-5"></i>
                            <span className="text-start lh-1">
                                <small className="d-block" style={{ fontSize: '0.6rem' }}>GET IT ON</small>
                                <strong>Google Play</strong>
                            </span>
                        </NavLink>
                    </div>
                </div>
            </div>
        </footer>
    </>
}
