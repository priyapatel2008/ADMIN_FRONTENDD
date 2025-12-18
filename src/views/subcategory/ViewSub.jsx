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
import { NavLink, useParams } from 'react-router-dom'

const ViewSub = () => {
  const {id} = useParams()
  const [subcategories, setSubcategories] = useState([]);
  const [categories, setCategories] = useState([]);
  let API_URL = import.meta.env.VITE_API_URL

  async function showApi() {
    await axios.get(`${API_URL}/category`)
    .then((res) => {
     setCategories(res.data);
     return axios.get(`${API_URL}/subcategory`);
    })
    .then((res)=>{
      setSubcategories(res.data)
    })
    .catch(err=>console.log(err))
  }


  useEffect(() => {
    showApi()
  }, [])

  
  const getCategoryName = (categoryId)=>{
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.name : "N/A";
  }


  async function trash(id) {
    if(confirm("Do you want to delete this sub-category?")){
      await axios.delete(`${API_URL}/subcategory/${id}`)
      .then(()=>{
        showApi()
      })
      .catch(err=>console.log(err))
    }
  }

  return (
    <>
    <CCardHeader className='bg-dark fs-4 p-1 text-white'>
      <strong>View Sub-Category </strong>
    </CCardHeader>
    <CTable align="middle" className="mb-0 border" hover responsive>
        <CTableHead className="text-nowrap">
          <CTableRow>
            <CTableHeaderCell className="bg-body-secondary text-center">#</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary text-center">Category</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary text-center">Sub Category</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary">Date</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary">Action</CTableHeaderCell>
          </CTableRow>
          </CTableHead>
          <CTableBody>
            {
             subcategories.map((sub, index) => (
              <CTableRow key={sub.id}>
                <CTableDataCell className="text-center">{index + 1}</CTableDataCell>
                
                <CTableDataCell className="text-center">
                {getCategoryName(sub.category) ?? "N/A"}
                </CTableDataCell>
                
                <CTableDataCell className="text-center">{sub.subcategory}</CTableDataCell>
                <CTableDataCell>{new Date(sub.createdAt).toLocaleDateString()}</CTableDataCell>
                <CTableDataCell>
                  <button onClick={() => trash(sub.id)} className="btn btn-outline-danger"><FaTrash/> </button>
                  <NavLink to={`/addsubcategory/addsub/${sub.id}`} className="mx-2 btn btn-outline-warning"><FaPenClip/></NavLink>
                </CTableDataCell>
              </CTableRow>
            ))
            }
          </CTableBody>
    </CTable> 
    </>
  )
}

export default ViewSub