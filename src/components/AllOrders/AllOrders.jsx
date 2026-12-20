import './AllOrders.css'

export default function AllOrders(){
    return<div className="orders d-flex flex-column justify-content-center align-items-center px-3">
    <div className="orders-card text-center">
        <div className="orders-icon mx-auto mb-4">
            <i className="fa-solid fa-check"></i>
        </div>
        <h2 className='orders-title mb-3'>All Orders Done</h2>
        <p className='orders-text m-0'><span className='orders-badge'>Done</span> <span className='orders-msg'>Your order has been sent successfily</span></p>
    </div>
    </div>
}
