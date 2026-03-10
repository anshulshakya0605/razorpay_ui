import { Card, CardContent, Container, Typography } from '@mui/material';
import React from 'react'
import PaymentButton from '../components/PaymentButton';

const CheckoutPage = () => {

  const productPrice = 500;

  return (
    <Container maxWidth="sm" sx={{mt:10}}>
      <Card>
        <CardContent>
          <Typography variant='h5' gutterBottom> 
            Product Checkout
          </Typography>

          <Typography variant='body1'>
            Product Price: ₹{productPrice}
          </Typography>

          <PaymentButton amount={productPrice} />

        </CardContent>
      </Card>

    </Container>
  )
}

export default CheckoutPage