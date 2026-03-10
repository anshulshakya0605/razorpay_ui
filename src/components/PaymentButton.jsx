import React from 'react'
import useRazorpay from '../hooks/useRazorpay'
import { Button } from '@mui/material';

const PaymentButton = ({amount}) => {

    const {startPayment, loading} = useRazorpay();

  return (
    
    <Button
    variant='contained'
    fullWidth
    disabled={loading}
    onClick={() => startPayment(amount)}
    >
        {loading ? "Processing..." : `Pay ₹ ${amount}`}
    </Button>
  )
}

export default PaymentButton