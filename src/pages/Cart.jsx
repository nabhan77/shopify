import { faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuantity, emptyCart, incrementQuantity, removeCartItem } from '../redux/slices/cartSlice'
import { Link } from 'react-router-dom'
import Header from '../components/Header'


function Cart() {
  const cart = useSelector(state => state.cart)
  const dispatch=useDispatch()
  const checkout=()=>{
    alert("Your order placed successfully...THANKYOU for purchasing with Shopify")
    dispatch(emptyCart())
  }
  return (
    <>
    <Header/>
    <div className='row'>
      {
        cart?.length>0 ?
        <>
        <div className='col-8'> 
      <table className='table m-5 border rounded shadow'>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Image</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
         {
          cart?.map((product,index)=>(
             <tr>
            <td>{index+1}</td>
            <td>{product?.title}</td>
            <td><img src={product?.thumbnail} alt='' width={70}/></td>
            <td>
              <div className='align-items-center justify-content-center'>
                <button className='btn fs-4 border shadow mx-2' onClick={()=>dispatch(decrementQuantity(product.id))} disabled={product.quantity==1}>-</button>
                <input value={product.quantity} type="text" style={{border:"none",width:"10px",fontSize:'20px'}} />
                <button onClick={()=>dispatch(incrementQuantity(product.id))} className='btn fs-4 border shadow mx-2'>+</button>
              </div>
            </td>
            <td>{product.totalprice.toFixed(2)}</td>
            <td>
              <button className='btn text-danger shadow rounded' onClick={()=>dispatch(removeCartItem(product.id))}><FontAwesomeIcon icon={faTrash} /></button>
            </td>
          </tr>
          ))
         }
        </tbody>
      </table>
      <div className='m-5 d-flex align-items-center justify-content-center'>
        <button className='btn btn-danger rounded' onClick={()=>dispatch(emptyCart())}>EMPTY CART</button> 
        <Link to={'/'}><button className='btn btn-success rounded ms-3'>SHOP MORE</button></Link>
      </div>
      </div>
      <div className='col-4' style={{marginTop:'50px',marginLeft:'50px',width:'400px'}}>
        <div className='border bg-secondary shadow p-5 text-center text-light'>
          <h3>Total Items: <span className='text-danger'>{cart?.length}</span></h3>
          <h3>Total Amount: <span className='text-danger'>{cart?.reduce((sum,p)=>sum+p.totalprice,0).toFixed(2)}</span></h3>    
          <button className='btn btn-primary w-100 rounded' onClick={checkout}>CHECKOUT</button>    
        </div>

      </div>
        </>

        :
        <div className='d-flex text-center fs-3 my-5 align-items-center justify-content-center text-danger fw-bold flex-column'>
          <img src="https://assets-v2.lottiefiles.com/a/0953d504-117d-11ee-aa49-1f149204cb5f/9uZcoEJaoF.gif" width={350} alt="" />
          Empty cart
        </div>
      }

    </div>
    </>
  )
}

export default Cart