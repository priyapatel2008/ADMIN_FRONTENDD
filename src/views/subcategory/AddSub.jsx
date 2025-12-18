import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CRow,
} from '@coreui/react'
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { Slide, toast, ToastContainer } from 'react-toastify';

const AddSub = () => {
  const { register, handleSubmit, reset, formState:{errors} } = useForm();
  const [categories, setCategories] = useState([]);

  const redirect = useNavigate();
  const { id } = useParams();
  let API_URL = import.meta.env.VITE_API_URL;

  // Fetch categories
  async function showApi() {
    await axios.get(`${API_URL}/category`)
    .then((res)=>{
      setCategories(res.data);
      })
      .catch((err)=>console.log(err))
    }
    
  //Add Sub-Category
  async function addsubcategory(data) {
    const newData = { ...data, createdAt: new Date() };
     axios.get(`${API_URL}/subcategory`)
      .then((res) => {
        const subcategories = res.data;
        const existingsubcategory = subcategories
        .find(subcategories => subcategories.subcategory.toLowerCase() === data.subcategory.toLowerCase()
      )
        if (existingsubcategory) {
          toast.error('Sub-Category already exists!', {
            position: "top-center",
            autoClose: 1500,
            theme: "dark",
            transition: Slide,
          });
          return;
        }else{
          axios.post(`${API_URL}/subcategory`, newData)
          .then(() => {
          toast.success('Sub-Category added successfully!', {
            position: "top-center",
            autoClose: 1500,
            theme: "dark",
            transition: Slide,
          });
          reset();
          redirect('/viewsubcategory/viewsub');
        })
        .catch(err=>console.log(err))
      }
      })
      .catch(err=>console.log(err))
  }


  
  useEffect(() => {
    showApi()
    if(id){
      axios.get(`${API_URL}/subcategory/${id}`)
      .then((res)=>{
          reset(res.data)
        })
        .catch(err=>console.log(err))
      }
    }, [id,reset]);


    async function updateSubCategory(data) {
      axios.put(`${API_URL}/subcategory/${id}`, data)
      .then(()=>{
        toast.success('Sub-Category updated successfully!', {
          position: "top-center",
          autoClose: 1500,
          theme: "dark",
          transition: Slide,
        })
        redirect('/viewsubcategory/viewsub');
      })
      .catch(err=>console.log(err))
    }
    
    function submit(data){
     if(id == null){
      addsubcategory(data);
     }
      else{
        updateSubCategory(data);
      } 
    }

  return (
    <>
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4 mx-auto">
          <CCardHeader className='bg-dark text-white'>
            <strong>Add Sub Category Name</strong>
          </CCardHeader>
          <CCardBody>
              <CForm className='mx-auto' onSubmit={handleSubmit(submit)}>
              <div className="mb-4">
                <CFormLabel htmlFor="category">Category List</CFormLabel>
                <CFormSelect
                  id="category"
                  {...register('category', { required: true })}
                >
                  <option value="" disabled selected>--Select Category--</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </CFormSelect>
              </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="subcategoryName">Sub Category Name</CFormLabel>
                  <CFormInput

                 {...register('subcategory', 
                { required: {
                  value: true,
                  message: 'Enter The Category Name',
                },
                minLength: {
                  value: 2,
                  message: 'Enter minimum 2 characters',
                },
                maxLength: {
                  value: 50,
                  message: 'Enter maximum 50 characters',
                },
                })}
                    className="form-control"
                    type="text"
                    placeholder="Enter Sub-Category Name"
                    />
                  {errors.subcategory && (
                  <p style={{ color: 'red', fontSize: '14px' }}>
                    {errors.subcategory.message}
                  </p>
                )}
                </div>
                {/* Submit Button */}
                <div className="mt-4">
                    {
                      id==null ?
                      <CButton type="submit" color="primary">Add Sub Category</CButton> 
                      :
                      <CButton type="submit" color="primary">Update Sub Category</CButton>
                    }
                </div>
              </CForm>
            <ToastContainer />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
    </>
  )
}

export default AddSub