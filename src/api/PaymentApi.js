import axios from "axios";

const API = axios.create({
    baseURL:'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json'
    }
})

export const createOrder = (data) => {
    return API.post('/payment/create-order', data);
}

export const verifyPayment = (data) => {
    return API.post('/payment/verify-payment',data);
}