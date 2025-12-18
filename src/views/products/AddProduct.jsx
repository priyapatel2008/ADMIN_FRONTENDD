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
import { func } from 'prop-types';
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { Slide, toast, ToastContainer } from 'react-toastify';

const AddProduct = () => {
  const { register, handleSubmit, reset, formState: { errors }, watch } = useForm();

  let API_URL = import.meta.env.VITE_API_URL;
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubCategories] = useState([]);
  const [Products, setProducts] = useState([]);
  // const [filteredSubs, setFilteredSubs] = useState([]);

  const { id } = useParams();
  const redirect = useNavigate()
  const selectedCategory = watch("category");

  useEffect(() => {
    axios.get(`${API_URL}/category`)
      .then(res => setCategories(res.data))
      .catch(err => console.log(err));
    axios.get(`${API_URL}/subcategory`)
      .then(res => setSubCategories(res.data))
      .catch(err => console.log(err))
  }, []);

  const filteredSubs = subcategories.filter(
    (sub) => sub.category === selectedCategory
  );

  async function addproduct(data) {
    const newData = { ...data, createdAt: new Date() }
    axios.get(`${API_URL}/products`)
      .then((res) => {
        const product = res.data
        const existingProduct = product
          .find(product => product.p_name.trim().toLowerCase() === data.p_name.trim().toLowerCase()
          )
        if (existingProduct) {
          toast.error('Product already exists!', {
            position: "top-center",
            autoClose: 1500,
            theme: "dark",
            transition: Slide,
          })
          return;
        } else {
          axios.post(`${API_URL}/products`, newData)
            .then(() => {
              toast.success('Product added successfully!', {
                position: "top-center",
                autoClose: 1500,
                theme: "dark",
                transition: Slide,
              })
              reset();
              redirect('/view/viewproduct')
            })
            .catch(err => console.log(err))
        }
      })
      .catch(err => console.log(err))
  }

  useEffect(() => {
    if (id) {
      axios.get(`${API_URL}/products/${id}`)
        .then((res) => {
          reset(res.data)
        })
        .catch(err => console.log(err))
    }
  }, [id, reset])

  async function updateProduct(data) {
    axios.put(`${API_URL}/products/${id}`, data)
      .then((res) => {
        toast.success('Product updated successfully!', {
          position: "top-center",
          autoClose: 1500,
          theme: "dark",
          transition: Slide,
        })
        reset();
        redirect('/view/viewproduct')
      })
      .catch(err => console.log(err))
  }

  function onSubmit(data) {
    if (id) {
      updateProduct(data)
    } else {
      addproduct(data)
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
              <CForm className='mx-auto' onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-4">
                  <CFormLabel htmlFor="exampleFormControlInput1">Category List</CFormLabel>
                  <CFormSelect
                    {...register('category', { required: true })}
                    defaultValue=""
                  >
                    <option value="" disabled>--Select Category--</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </CFormSelect>
                </div>
                <div className="mb-4">
                  <CFormLabel htmlFor="exampleFormControlInput1">Sub-Category List</CFormLabel>
                  <CFormSelect defaultValue=""
                    {...register("subcategory", { required: true })}>
                    <option value="" disabled >--Select Sub Category</option>
                    {filteredSubs.length > 0 ? (
                      filteredSubs.map((sub) => (
                        <option key={sub.id} value={sub.subcategory}>{sub.subcategory}</option>
                      ))
                    ) : (
                      <option value="" disabled>No Subcategories available</option>
                    )}
                  </CFormSelect>
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="exampleFormControlInput1">Product Name</CFormLabel>
                  <CFormInput
                    {...register('p_name',
                      {
                        required: {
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
                    placeholder="Enter Product Name" />
                  {errors.p_name && (
                    <p style={{ color: 'red', fontSize: '14px' }}>
                      {errors.p_name.message}
                    </p>
                  )}
                </div>
                <div className="mb-3">
                  <CFormLabel htmlFor="exampleFormControlInput1">Product Price</CFormLabel>
                  <CFormInput
                    {...register('p_price',
                      {
                        required: {
                          value: true,
                          message: 'Enter The Product Price',
                        },
                        min: {
                          value: 1,
                          message: 'Price must be greater than 0',
                        },
                      })}
                    className="form-control"
                    type="number"
                    placeholder="Enter Product Price" />
                  {errors.p_price && (
                    <p style={{ color: 'red', fontSize: '14px' }}>
                      {errors.p_price.message}
                    </p>
                  )}
                </div>
                <div className="mt-4">
                  {
                    id == null
                      ?
                      <CButton type="submit" color="primary">Add Product</CButton>
                      :
                      <CButton type="submit" color="warning">Update Product</CButton>
                  }
                </div>
              </CForm>
            </CCardBody>
            <ToastContainer />
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default AddProduct