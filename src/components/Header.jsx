import { faShopify } from '@fortawesome/free-brands-svg-icons';
import { faCartArrowDown, faHeart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import { Badge } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProduct } from '../redux/slices/productSlice';


function Header({insideLanding}) {
  const wishlist = useSelector(state => state.wishlist)
  const dispatch=useDispatch()
  const cart=useSelector(state=> state.cart)
  return (
    <Navbar expand="lg" className="bg-black">
      <Container>
        <Navbar.Brand as={Link} to="/" id="Shopify" className="text-light fs-2 fw-bold"
          style={{ fontFamily: "Ubuntu" }}>
          <FontAwesomeIcon icon={faShopify} className="text-success" />
          Shopify
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            {
             insideLanding&& <input onChange={(e)=>dispatch(searchProduct(e.target.value))} type="text" className='form-control rounded w-full' placeholder='search product here!' />
            }
          </Nav>
          <div className='mt-2'>
            <Link to={'/wishlist'}>
              <FontAwesomeIcon icon={faHeart} className='text-danger fs-2' />
              <Badge className='fs-6' bg="secondary">{wishlist.length}</Badge>
            </Link>
            <Link to={'/cart'}>
              <FontAwesomeIcon icon={faCartArrowDown} className='text-success fs-2 ms-4' />
              <Badge className='fs-6' bg="secondary">{cart.length}</Badge>
            </Link>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header