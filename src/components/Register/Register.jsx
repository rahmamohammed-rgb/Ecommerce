import { useFormik } from 'formik'
import './Register.css'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import * as Yup from 'yup';
import { useState, useContext } from 'react';
import {UserContext} from '../../Context/UserContext';

export default function Register() {
    let navigate = useNavigate()
    const [apiError, setApiError] = useState('');
    let { setLogin } = useContext(UserContext)

    async function handleRegister(formsData) {
        setApiError('');
        return axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', formsData)
            .then((response) => {
                console.log('success', response)
                if (response.data.message == 'success') {
                    localStorage.setItem('userToken', response.data.token)
                    setLogin(response.data.token)
                    navigate('/signin')
                }
            }
            )
            .catch((error) => {
                    console.log('error', error.response.data.message)
                    setError(error.response.data.message)
                }
            );
    }

    let validationSchema = Yup.object({
        name: Yup.string().required('name is required').min(3, 'min length is 3').max(10, 'max length is 10'),
        email: Yup.string().required('email is required').email('enter valid email'),
        phone: Yup.string().required('phone is required').matches(/^01[1250][0-9]{8}$/, 'phone is not valid'),
        password: Yup.string().required('password is required').matches(/^[A-Z][a-z0-9]{6,8}$/, 'password is not valid'),
        rePassword: Yup.string().required('confirm password is required').oneOf([Yup.ref('password')], 'passwords do not match'),
    })

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            rePassword: '',
            phone: ''
        },
        validationSchema: validationSchema,
        onSubmit: handleRegister
    })


    return <>
        <section className="py-3 py-md-5 py-xl-8 sigup">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="mb-5">
                            <h2 className="display-6 fw-bold text-center text-white">Register Now</h2>
                            <p className="text-center m-0 text-white-50">Already have an account? <Link to="/signin" className="link-primary fw-bold text-decoration-none">Sign in</Link></p>
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-10 col-xl-8">
                        <div className="row gy-5 justify-content-center">
                            <div className="col-12 col-lg-5">

                                {apiError && (
                                    <div className="alert alert-danger">
                                        {apiError}{' '}
                                        {apiError.includes('already registered') && (
                                            <Link to="/signin" className="alert-link">Go to Sign in</Link>
                                        )}
                                    </div>
                                )}

                                <form action="#!" onSubmit={formik.handleSubmit}>
                                    <div className="row gy-3 overflow-hidden">
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="text" className={`form-control border-bottom rounded-5 border-1 border-white shadow-sm fw-bold ${formik.touched.name && formik.errors.name ? 'is-invalid' : ''}`} name="name" value={formik.values.name} id="name" placeholder="userName" required onChange={formik.handleChange} onBlur={formik.handleBlur} />
                                                {formik.touched.name && formik.errors.name ? (
                                                    <div className="text-danger">{formik.errors.name}</div>
                                                ) : null}
                                                <label htmlFor="name" className="form-label">Name</label>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="email" className={`form-control border-bottom rounded-5 border-1 border-white shadow-sm fw-bold ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`} name="email" value={formik.values.email} id="email" placeholder="name@example.com" required onChange={formik.handleChange} onBlur={formik.handleBlur} />
                                                {formik.touched.email && formik.errors.email ? (
                                                    <div className="text-danger">{formik.errors.email}</div>
                                                ) : null}
                                                <label htmlFor="email" className="form-label">Email</label>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="password" className={`form-control border-bottom rounded-5 border-1 border-white shadow-sm fw-bold ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`} name="password" value={formik.values.password} id="password" placeholder="Password" required onChange={formik.handleChange} onBlur={formik.handleBlur} />
                                                {formik.touched.password && formik.errors.password ? (
                                                    <div className="text-danger">{formik.errors.password}</div>
                                                ) : null}
                                                <label htmlFor="password" className="form-label">Password</label>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="password" className={`form-control border-bottom rounded-5 border-1 border-white shadow-sm fw-bold ${formik.touched.rePassword && formik.errors.rePassword ? 'is-invalid' : ''}`} name="rePassword" value={formik.values.rePassword} id="rePassword" placeholder="repassword" required onChange={formik.handleChange} onBlur={formik.handleBlur} />
                                                {formik.touched.rePassword && formik.errors.rePassword ? (
                                                    <div className="text-danger">{formik.errors.rePassword}</div>
                                                ) : null}
                                                <label htmlFor="rePassword" className="form-label">Repassword</label>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="tel" className={`form-control border-bottom rounded-5 border-1 border-white shadow-sm fw-bold ${formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''}`} name="phone" value={formik.values.phone} id="phone" placeholder="phone" required onChange={formik.handleChange} onBlur={formik.handleBlur} />
                                                {formik.touched.phone && formik.errors.phone ? (
                                                    <div className="text-danger">{formik.errors.phone}</div>
                                                ) : null}
                                                <label htmlFor="phone" className="form-label">Phone</label>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="d-grid">
                                                <button className="btn btn-success btn-lg" type="submit">Sign up</button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                            <div className="col-12 col-lg-2 d-flex align-items-center justify-content-center gap-3 flex-lg-column text-white">
                                <div className="h-100 d-none d-lg-block bg-white" style={{ width: 1, bsBgOpacity: '.1' }} />
                                <div className="w-100 d-lg-none" style={{ height: 1, bsBgOpacity: '.1' }} />
                                <div>or</div>
                                <div className="h-100 d-none d-lg-block bg-white" style={{ width: 1, bsBgOpacity: '.1' }} />
                                <div className="w-100 d-lg-none" style={{ height: 1, bsBgOpacity: '.1' }} />
                            </div>
                            <div className="col-12 col-lg-5 d-flex align-items-center">
                                <div className="d-flex gap-3 flex-column w-100 ">
                                    <a href="#!" className="btn btn-lg btn-danger">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" className="bi bi-google" viewBox="0 0 16 16">
                                            <path d="M15.545 6.558a9.42 9.42 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.689 7.689 0 0 1 5.352 2.082l-2.284 2.284A4.347 4.347 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.792 4.792 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.702 3.702 0 0 0 1.599-2.431H8v-3.08h7.545z" />
                                        </svg>
                                        <span className="ms-2 fs-6">Sign in with Google</span>
                                    </a>
                                    <a href="#!" className="btn btn-lg btn-primary">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" className="bi bi-facebook" viewBox="0 0 16 16">
                                            <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z" />
                                        </svg>
                                        <span className="ms-2 fs-6">Sign in with Facebook</span>
                                    </a>
                                    <a href="#!" className="btn btn-lg btn-dark">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} fill="currentColor" className="bi bi-apple" viewBox="0 0 16 16">
                                            <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43Zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282Z" />
                                            <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43Zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282Z" />
                                        </svg>
                                        <span className="ms-2 fs-6">Sign in with Apple</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
}