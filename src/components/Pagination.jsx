import React from 'react'

function Pagination({cardPerPage,totalProducts,setCurrentPage,currentPage}) {
    let pages=[]
    
    for(let i=1;i<=Math.ceil(totalProducts/cardPerPage);i++){
        pages.push(i)
    }

  return (
    <>
            <button onClick={()=>setCurrentPage(currentPage-1)} disabled={currentPage==1} className='btn shadow bg-light border-dark text-primary rounded fw-bold px-3 py-2'>Prev</button>

    {
        pages?.map(page=>(
            <button key={page} onClick={()=>setCurrentPage(page)} className={`btn border-dark shadow fw-bold text-primary rounded mx-2 px-3 py-2 ${currentPage==page&&'bg-primary text-light'}`}>{page}</button>
        ))
    }
    <button onClick={()=>setCurrentPage(currentPage+1)} disabled={currentPage==pages.length} className='btn shadow bg-light border-dark text-primary rounded fw-bold px-3 py-2'>Next</button>
    </>
  )
}

export default Pagination