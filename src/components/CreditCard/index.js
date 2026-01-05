// Write your code here

import {useState} from 'react'

import {
  CreditDiv,
  Img,
  PaymentDiv,
  MainDiv,
  MainHeading,
  Payment,
} from './styledComponents'

const CreditCard = () => {
  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const cdName = event => {
    setCardName(event.target.value)
  }
  const cdNumber = event => {
    setCardNumber(event.target.value)
  }

  return (
    <MainDiv>
      <CreditDiv>
        <div>
          <MainHeading>CREDIT CARD</MainHeading>
          <Img data-testid="creditCard">
            <p>{cardName}</p>
            <div>
              <p>CARDHOLDER NAME</p>
              <p>{cardNumber}</p>
            </div>
          </Img>
        </div>
      </CreditDiv>
      <Payment>
        <PaymentDiv>
          <h1>Payment Method</h1>
          <br />
          <input type="text" onChange={cdName} placeholder="Card Number" />
          <br />
          <br />
          <input
            type="text"
            onChange={cdNumber}
            placeholder="Cardholder Name"
          />
        </PaymentDiv>
      </Payment>
    </MainDiv>
  )
}

export default CreditCard
