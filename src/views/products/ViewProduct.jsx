import {
 CCardHeader,
 CTable, 
 CTableBody, 
 CTableDataCell, 
 CTableHead, 
 CTableHeaderCell, 
 CTableRow,
} from '@coreui/react'
import axios from 'axios';
import { useEffect, useState } from 'react';
import { FaTrash } from 'react-icons/fa';
import { FaPenClip } from 'react-icons/fa6';
import { NavLink } from 'react-router-dom';

const ViewProduct = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  // const [subcategories, setSubCategories] = useState([]);


  let API_URL = import.meta.env.VITE_API_URL;

  async function showApi() {
    axios.get(`${API_URL}/category`)
    .then((res)=>{
      setCategories(res.data)
      // setSubCategories(res.data)
      return axios.get(`${API_URL}/products`)
    })
    .then((res)=>{
      setProducts(res.data)
    })
    .catch(err=>console.log(err))
  }

  useEffect(()=>{
    showApi()
  },[])

    const getCategoryName = (categoryId)=>{
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.name : "N/A";
  }

    // const getSubCategoryName = (subcategoryId)=>{
    //   const subcategory = subcategories.find((s)=>s.id === subcategoryId);
    //   return subcategory ? subcategory.subcategory : "N/A"
    // }

  async function trash(id){
    if(confirm("Do you want to delete this Product?")){
      axios.delete(`${API_URL}/products/${id}`)
      .then(()=>{
        showApi()
      })
      .catch(err=>console.log(err))
    }
  }
  return (
    <>
    <CCardHeader className='bg-dark fs-4 p-1 text-white'>
    <strong>View Product</strong>
    </CCardHeader>
    <CTable align="middle" className="mb-0 border" hover responsive>
        <CTableHead className="text-nowrap">
            <CTableRow>
            <CTableHeaderCell className="bg-body-secondary">#</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary text-center">Category</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary text-center">Sub Category</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary text-center">Product Name</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary">Product Price</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary">Created At</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary">Action</CTableHeaderCell>
            </CTableRow>
        </CTableHead>
        <CTableBody>
          {
            products.map((products, index)=>(
              <CTableRow key={products.id}>
                <CTableDataCell className="text-center">{index + 1}</CTableDataCell>
                <CTableDataCell className="text-center">
                  {
                    getCategoryName(products.category) ?? "N/A"
                  }
                </CTableDataCell>
                <CTableDataCell className="text-center">
                  {products.subcategory}</CTableDataCell>
                <CTableDataCell className="text-center">{products.p_name}</CTableDataCell>
                <CTableDataCell className="text-center">{products.p_price}</CTableDataCell>
                <CTableDataCell>{new Date(products.createdAt).toLocaleDateString()}</CTableDataCell>
                <CTableDataCell>
                  <button onClick={() => trash(products.id)} className="btn btn-outline-danger"><FaTrash/> </button>
                  <NavLink to={`/add/addproduct/${products.id}`}
                  className="mx-2 btn btn-outline-warning">
                    <FaPenClip/>
                  </NavLink>
                </CTableDataCell>
              </CTableRow>
            ))
          }
        </CTableBody>
    </CTable> 
    </>
  )
}

export default ViewProduct