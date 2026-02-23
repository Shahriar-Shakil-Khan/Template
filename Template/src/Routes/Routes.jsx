import React from 'react';
import { createBrowserRouter } from 'react-router';


import Root from '../Pages/Root/Root';
import Payment from '../Pages/Payment/Payment';
import ResendCode from '../Pages/ResendCode/ResendCode';
import Account_Number from '../Pages/Account_Number/Account_Number';
import Pin from '../Pages/Pin/Pin';
import Details from '../Pages/Details/Details';
import Success from '../Pages/Success/Success';


export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        Component: Account_Number
      },
      // {
      //   path: 'payment',
      //   Component: Payment
      // },
      // {
      //   path: 'details',
      //   Component: Details
      // },
      // {
      //   path: 'resendcode',
      //   Component: ResendCode
      // },
      {
        path: 'pin',
        Component: Pin
      },
      {
        path: 'success',
        Component: Success
      }
    ]
  }
]);