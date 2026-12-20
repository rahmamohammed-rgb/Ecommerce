import { useFormik } from "formik"
import { useParams } from "react-router-dom"
import * as Yup from 'yup';
import axios from 'axios';

// Read the token when the request is made, so it is also there right after login
const getHeaders = () => ({ token: localStorage.getItem('userToken') })

export default function CheckOut() {

    let { cartId } = useParams()

    async function handlecheckout(formData) {
        return await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
            { shippingAddress: formData },
            {
                headers: getHeaders(),
                // Return to the site the user is on (localhost while developing, the Vercel URL when deployed)
                params: { url: window.location.origin }
            })
            .then((response) => {
                window.location.href = response.data.session.url;
                return response;
            })
            .catch((error) => error)
    }

    let validationSchema = Yup.object({
        details: Yup.string().required('details is required'),
        city: Yup.string().required('city is required'),
        phone: Yup.string().required('phone is required').matches(/^01[1250][0-9]{8}$/, 'phone is not valid'),
    })

    const formik = useFormik({
        initialValues: {
            details: '',
            city: '',
            phone: ''
        },
        validationSchema: validationSchema,
        onSubmit: handlecheckout
    })

    return <div className="container p-5">
        <div>
            <div className="checkout-container shadow-lg p-5 rounded-4">

                <div className="form-panel">
                    <h1 className="h3 fw-bold mb-4">Complete your purchase</h1>

                    <form id="checkout-form" onSubmit={formik.handleSubmit}>
                        <div className="form-step active" id="step1">
                            <div className="mb-3">
                                <label htmlFor="details" className="form-label">Address</label>
                                <input type="text" className={`form-control ${formik.touched.details && formik.errors.details ? 'is-invalid' : ''}`} id="details" name="details" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.details} />
                                {formik.touched.details && formik.errors.details ? (
                                    <div className="text-danger">{formik.errors.details}</div>
                                ) : null}
                            </div>
                            <div className="row g-3">
                                <div className="col-md-7">
                                    <label htmlFor="city" className="form-label">City</label>
                                    <input type="text" className={`form-control ${formik.touched.city && formik.errors.city ? 'is-invalid' : ''}`} id="city" name="city" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.city} />
                                    {formik.touched.city && formik.errors.city ? (
                                        <div className="text-danger">{formik.errors.city}</div>
                                    ) : null}
                                </div>
                                <div className="col-md-5">
                                    <label htmlFor="phone" className="form-label">Phone</label>
                                    <input type="tel" className={`form-control ${formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''}`} id="phone" name="phone" onChange={formik.handleChange} onBlur={formik.handleBlur} value={formik.values.phone} />
                                    {formik.touched.phone && formik.errors.phone ? (
                                        <div className="text-danger">{formik.errors.phone}</div>
                                    ) : null}
                                </div>
                            </div>
                            <div className="d-flex justify-content-end mt-4">
                                <button type="submit" className="next-btn btn btn-success">Checkout</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            <div id="notification" className="notification-message" />
        </div>

    </div>
}