import {
  CCardHeader,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { FaTrash } from 'react-icons/fa'
import { FaPencil } from 'react-icons/fa6'
import { NavLink, useParams } from 'react-router-dom'
const View = () => {
  const [categories, setCategories] = useState([])
 const {id} = useParams()
  let API_URL = import.meta.env.VITE_API_URL
async function showApi() {
  try {
    const res = await axios.get(`${API_URL}/category`);
    // console.log("API RESPONSE:", res.data);
    setCategories(res.data);
  } catch (err) {
    console.log(err);
  }
}
  useEffect(() => {
    showApi()
  }, [])


async function trash(id) {
  try {
    if (confirm("Are you sure you want to delete this category?")) {
      await axios.delete(`${API_URL}/category/${id}`);
      await showApi();
    }
  } catch (error) {
    console.log(error);
  }
}

  return (
    <>
      <CCardHeader className='bg-dark fs-4 p-1 text-white'>
        <strong>View Category </strong>
      </CCardHeader>
      <CTable align="middle" className="mb-0 border" hover responsive>
        <CTableHead className="text-nowrap">
          <CTableRow>
            <CTableHeaderCell className="bg-body-secondary">#</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary">Category</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary">Created At</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary">Updated At</CTableHeaderCell>
            <CTableHeaderCell className="bg-body-secondary">Action</CTableHeaderCell>
          </CTableRow>
        </CTableHead>

        <CTableBody>
          {
            categories.map(({ id, name, createdAt, updatedAt }, index) => (
                <CTableRow key={id}>
                  <CTableDataCell>{index + 1}</CTableDataCell>
                  <CTableDataCell>{name}</CTableDataCell>
                  <CTableDataCell>{new Date(createdAt).toDateString()}</CTableDataCell>
                  <CTableDataCell>{new Date(updatedAt).toDateString()}</CTableDataCell>
                  <CTableDataCell>
                    <button onClick={() => trash(id)} className="btn btn-outline-danger"><FaTrash/> </button>
                    <NavLink to={`/addcategory/add/${id}`} className="mx-2 btn btn-outline-warning"><FaPencil/></NavLink>
                  </CTableDataCell>
                </CTableRow>
            ))
          }
        </CTableBody>
      </CTable>
    </>
  )
}

export default View
