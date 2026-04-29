import React from 'react'
import img from '../../../../assets/expensify-footer-logo-green.svg'
const Footer = () => {
  return (



    <div className='bg-[rgb(6,27,9)] h-full w-full'>
   <div className="flex gap-55 p-20">
    
  <div className="text-green-400 font-semibold ">Features              
   <ul className='text-white space-y-3 text-sm mt-3'> <li> Expense Management</li>
   <li>Spend Management</li>
    <li>Expense Reports</li>
     <li>Company Credit Card</li>
     <li>Receipt Scanning App</li>
    <li>Bill Pay</li>                                                  
    <li>Invoicing</li>
    <li>Payroll</li>
    <li>Travel</li>
</ul>
  </div>  

  <div className="text-green-400 font-semibold">Resources

   <ul className='text-white space-y-3 mt-3'> <li> ExpensifyApproved</li>
   <li>Press Kit</li>
    <li>Support</li>
     <li>ExpensifyHelp</li>
     <li>Terms of services</li>
     <li>Privicy</li>
</ul>
</div>
  <div className="text-green-400 font-semibold">Learn more
   <ul className='text-white space-y-3 mt-3'> <li>About Expensify</li>
   <li>Blog</li>
    <li>Jobs</li>
     <li>Expensify.org</li>
     <li>Investor Relations</li>
     
</ul>
</div>


  <div className="text-green-400 font-semibold">Get Started
  <ul className='text-white space-y-3 mt-3'>
<li>Create a new account</li>
<li>Login</li>

  </ul>
  </div>
</div>

<img src={img} alt="" />




    </div>
  )
}
export default Footer