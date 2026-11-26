import React from 'react'
import { Col, Row } from 'react-bootstrap'
import Card from 'react-bootstrap/Card';
import { faCartPlus, faHeartCircleMinus, faHeartCirclePlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';
import Header from '../components/Header';


function Wishlist() {
  const wishlist=useSelector(state=>state.wishlist)
  const cart=useSelector(state=>state.cart)
  const dispatch=useDispatch()
   const handleCart=(product)=>{
       const existingProduct=cart.find(item=>item.id==product.id)
      if(existingProduct){
        dispatch(addToCart(product))
        alert("product quantity incremented")
        dispatch(removeFromWishlist(product.id))
      }
      else{
        dispatch(addToCart(product))
        dispatch(removeFromWishlist(product.id))
      }
    }
  return (
    <>
    <Header/>
    <div className='m-5'>
      <Row>
        {
          wishlist?.length>0 ?
          wishlist?.map(pro=>(
            <Col key={pro?.id} lg={3} md={4} sm={6}>
          <Card style={{ width: '18rem' }} className='p-2 rounded shadow'>
            <Card.Img variant="top" src={pro?.thumbnail} />
            <Card.Body className='text-center'>
              <Card.Title style={{fontWeight:'bold'}}>{pro?.title.slice(0,10)}...</Card.Title>
               <button className='btn' onClick={() => dispatch(removeFromWishlist(pro?.id))}>
                <FontAwesomeIcon icon={faHeartCircleMinus} className='text-danger mx-4 fs-3'/>
              </button>
              <button onClick={()=>handleCart(pro)} className='btn'>
                <FontAwesomeIcon icon={faCartPlus} className='text-success mx-4 fs-3'/>
              </button>
            </Card.Body>
          </Card>
        </Col>
          ))
          :
          <div className='d-flex align-items-center justify-content-center mt-5'>
            <img src="https://sppvinayak.com/uploads/empty_wishlist.png" alt="" />
          </div>
}
      </Row>
    </div>
    </>
  )
}

export default Wishlist