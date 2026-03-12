import { useState } from "react"
import { createOrder, verifyPayment } from "../api/PaymentApi";
import { toast } from "react-toastify";


const useRazorpay = () => {
    const [loading, setLoading] = useState(false);

    const startPayment = async (amount) => {

        try {
            setLoading(true)

            const orderResponse = await createOrder({
                amount: amount,
                currency: "INR"
            });

            const { orderId, key } = orderResponse.data;

            const options = {
                key: key,
                amount: amount * 100,
                currency: "INR",
                name: "MyStore",
                description: "Test Payment",
                order_id: orderId,

                handler: async function (response) {
                    try {
                        const verifyResponse = await verifyPayment({
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature
                        });
                        toast.success("Payment Successful" || response.data.message);
                    }
                    catch (e) {
                        toast.error("Verification failed");
                    }

                    console.log("my response:", response);
                    console.log("Verify payload:", {
                        razorpayOrderId: response.razorpay_order_id,
                        razorpayPaymentId: response.razorpay_payment_id,
                        razorpaySignature: response.razorpay_signature
                    });


                    console.log(verifyResponse.data);

                },

                prefill: {
                    name: "Shakya ji",
                    email: "shakya@gmail.com",
                    contact: "9898989898",
                },
                theme: {
                    color: "#1976d2"
                }
            }

            const rzp = new window.Razorpay(options);
            rzp.open();

        } catch (error) {
            toast.error("Payment Failed")
            console.log(error);

        } finally {
            setLoading(false)
        }
    }

    return { startPayment, loading }

}

export default useRazorpay;