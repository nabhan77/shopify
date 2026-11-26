import React, { useEffect, useState } from 'react'
import { Col, Row, Spinner } from 'react-bootstrap'
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProduct } from '../redux/slices/productSlice';
import Pagination from '../components/Pagination';
import Header from '../components/Header';


function Landing() {
  const { loading, allProducts, error } = useSelector((state) => state.product)
  const [currentPage,setcurrentPage]=useState(1)
  let cardPerPage=8
  let endingIndex=currentPage*cardPerPage
  let startingIndex=endingIndex-cardPerPage
  let currentProduct=allProducts.slice(startingIndex,endingIndex)

  useEffect(() => {
    const totalPages = Math.ceil(allProducts.length / cardPerPage)

    if (currentPage > totalPages && currentPage !== 1) {
        setcurrentPage(1)
    }
}, [allProducts, currentPage])


  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchProduct())
  }, [])

  return (
    <>
    <Header insideLanding/>
    <div className='m-5'>
      {
        loading ?
          <div className='text-center my-5'>
            <Spinner animation="border" variant="danger" />
          </div>
          :
          <Row>
            {
              currentProduct?.length > 0 ?

                <>
                {
                  currentProduct?.map(pro => (
                  <Col key={pro.id} lg={3} md={4} sm={6} className='mt-3'>
                    <Card style={{ width: '18rem' }} className='p-2 rounded shadow'>
                      <Card.Img variant="top" src={pro?.thumbnail} />
                      <Card.Body className='text-center'>
                        <Card.Title style={{ fontWeight: 'bold' }}>{pro?.title.slice(0, 10)}</Card.Title>
                        <Card.Text>
                          <Link to={`/view/${pro?.id}`} id='Details'>View More</Link>
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  </Col>
                ))
                }
                <div className='text-center' style={{marginTop:"100px"}}>
                <Pagination cardPerPage={cardPerPage} totalProducts={allProducts?.length} setCurrentPage={setcurrentPage} currentPage={currentPage}/>
                </div>
                </>
                :
                <p className='text-center my-5 fs-4 text-danger fw-bold'>No Products Found!</p>
            }
          </Row>
      }
    </div>
    </>
  )
}

export default Landing