// Style your elements here

import styled from 'styled-components'

export const MainDiv = styled.div`
    display:flex;
    height:60vh;
    background-color:white;
`

export const CreditDiv = styled.div`
    display:flex;
    justify-content:center;
    background-color:#3b4b69;
    width:60vw;    
`

export const PaymentDiv = styled.div`
    background-color:white;
    margin:10px;
    padding:60px;
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    box-shadow: 5px 5px 5px 10px #888888;
    width:50vw;
`

export const MainHeading = styled.h1`
    color:white;
    text-align:center;
    text-decoration: underline yellow;
    padding-top:100px;
    border:underline, yellow;    
`

export const Img = styled.div`
    width:500px;
    border-radius:20px;
    display:flex;
    flex-direction:column;
    justify-content:space-around;
    align-items:center;
    height:350px;
    background-repeat:no-repeat;
    color:white;
    background-image:url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png')
`
export const Payment = styled.div`
    align-self:center;
`
