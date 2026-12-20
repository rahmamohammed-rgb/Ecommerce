import axios from "axios";
import { createContext, useState } from "react";

export const cartContext = createContext();
let headers = { token: localStorage.getItem('userToken') }

export default function CartContextProvider(props) {

    let [cartNum, setNum] = useState(0);

    async function addProductToCart(productId) {
        return axios.post(
            'https://ecommerce.routemisr.com/api/v1/cart',
            { productId },
            { headers: headers }
        )
            .then((response) => {
                return response
            })
            .catch((error) => error)
    }

    async function getProductToCart() {
        return axios.get('https://ecommerce.routemisr.com/api/v1/cart', { headers: headers })
            .then((response) => {
                setNum(response.data.numOfCartItems);
                console.log(cartNum);
                return response;
            })
            .catch((error) => error)
    }

    async function deleteProductFromCart(deletedId) {
        return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${deletedId}`, { headers: headers })
            .then((response) => {
                setNum(response.data.numOfCartItems);
                console.log(cartNum);
                return response;
            })
            .catch((error) => error)
    }

    async function updateProductInCart(id, count) {
        return axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, { count: count }, { headers: headers })
            .then((response) => {
                setNum(response.data.numOfCartItems)
                console.log(cartNum);
                return response
            })
            .catch((error) => error)
    }

    return (
        <cartContext.Provider value={{ addProductToCart, getProductToCart, deleteProductFromCart, updateProductInCart , cartNum}}>
            {props.children}
        </cartContext.Provider>
    )
}