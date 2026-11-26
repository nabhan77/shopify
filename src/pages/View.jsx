import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Col, Row } from 'react-bootstrap'
import React, { useEffect, useState } from 'react'
import { faCartPlus, faHeartCirclePlus } from '@fortawesome/free-solid-svg-icons'
import { useParams } from 'react-router-dom'
import { addToWishList } from '../redux/slices/wishlistSlice'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/slices/cartSlice'
import Header from '../components/Header'


function View() {
  const[product,setProduct]=useState({})
  const wishlist=useSelector(state=>state.wishlist)
  const cart = useSelector(state => state.cart)
  const dispatch=useDispatch()
  const {id}=useParams()
  useEffect(()=>{
    if(localStorage.getItem("products")){
      let product=JSON.parse(localStorage.getItem("products"))
      setProduct(product.find(pr=>pr.id==id))
    }
  },[])

  const handleWishlist=()=>{
    const existingProduct=wishlist.find(pr=>pr.id==product.id)
    if(existingProduct){
      alert("product already in your wishlist")
    }
    else{
      dispatch(addToWishList(product))
      alert("Product added to Wishlist")
    }
  }

  const handleCart=()=>{
     const existingProduct=cart.find(item=>item.id==product.id)
    if(existingProduct){
      dispatch(addToCart(product))
      alert("product quantity incremented")
    }
    else{
      dispatch(addToCart(product))
      alert("Product added to Cart")
    }
  }

  return (
   <>
   <Header/>
    <div className='m-5'>
      <Row className='align-items-center'>

        <Col lg={6} className='text-center'>
          <img style={{width:'340px',height:'480px'}} className='rounded shadow' src={product?.thumbnail} alt="" />
        </Col>

        <Col lg={6}>
          <h3 className='text-black fw-bold' style={{fontFamily:"inherit"}}>{product?.title}</h3>
          <h4 className='text-danger fw-bold mt-3'>{product?.price}</h4>
          <p className='fw-bold' style={{fontSize:'13px'}}>{product?.description}</p>
            <div className='d-flex text-align-center justify-content-between'>
              <button onClick={handleWishlist} className='btn'>
                <FontAwesomeIcon icon={faHeartCirclePlus} className='text-danger fs-3'/>
              </button>
              <button onClick={handleCart} className='btn'>
                <FontAwesomeIcon icon={faCartPlus} className='text-success fs-3'/>
              </button>

            </div>
        </Col>

      </Row>
    </div>
   </>
  )
}

export default View