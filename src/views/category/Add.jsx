import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CFormLabel,
  CRow,
} from '@coreui/react';
import axios from 'axios';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { Slide, toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Add = () => {
  const { id } = useParams(); // if id exists, we are in edit mode
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const redirect = useNavigate();

  // ✅ Correct way to get environment variable in Vite
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  console.log("API URL:", API_URL); // Optional: check in browser console

  // Add Category
  const addCategory = async (data) => {
    try {
      const newData = { ...data, createdAt: new Date() };

      // Fetch existing categories
      const res = await axios.get(`${API_URL}/category`);
      const categories = res.data?.data || [];

      const existingCategory = categories.find(
        (cat) => cat.name.toLowerCase() === data.name.toLowerCase()
      );

      if (existingCategory) {
        toast.error('Category already exists!', {
          position: "top-center",
          autoClose: 1500,
          theme: "dark",
          transition: Slide,
        });
        return;
      }

      await axios.post(`${API_URL}/category`, newData, {
        headers: { "Content-Type": "application/json" },
      });

      toast.success('Category added successfully!', {
        position: "top-center",
        autoClose: 1500,
        theme: "dark",
        transition: Slide,
      });

      reset();
      redirect('/viewcategory/view');
    } catch (err) {
      console.error("Add category error:", err.response?.data || err.message);
      toast.error('Error adding category', {
        position: "top-center",
        autoClose: 1500,
        theme: "dark",
        transition: Slide,
      });
    }
  };

  // Update Category
  const updateCategory = async (data) => {
    try {
      const updatedData = { ...data, updatedAt: new Date() };

      await axios.put(`${API_URL}/category/${id}`, updatedData, {
        headers: { "Content-Type": "application/json" },
      });

      toast.success('Category updated successfully!', {
        position: "top-center",
        autoClose: 1500,
        theme: "dark",
        transition: Slide,
      });

      redirect('/viewcategory/view');
    } catch (err) {
      console.error("Update category error:", err.response?.data || err.message);
      toast.error('Error updating category', {
        position: "top-center",
        autoClose: 1500,
        theme: "dark",
        transition: Slide,
      });
    }
  };

  // Load category data if editing
  useEffect(() => {
    if (id) {
      axios.get(`${API_URL}/category/${id}`)
        .then(res => reset(res.data))
        .catch(err => console.error("Load category error:", err.response?.data || err.message));
    }
  }, [id, reset, API_URL]);

  // Form submit handler
  const onSubmit = (data) => {
    if (id) {
      updateCategory(data);
    } else {
      addCategory(data);
    }
  };

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4 mx-auto">
          <CCardHeader className='bg-dark text-white'>
            <strong>{id ? 'Edit' : 'Add'} Category</strong>
          </CCardHeader>
          <CCardBody>
            <CForm className='mx-auto' onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <CFormLabel htmlFor="categoryName">Category Name</CFormLabel>
                <CFormInput
                  {...register('name', {
                    required: { value: true, message: 'Enter the Category Name' },
                    minLength: { value: 2, message: 'Enter minimum 2 characters' },
                    maxLength: { value: 50, message: 'Enter maximum 50 characters' },
                  })}
                  type="text"
                  placeholder="Enter Category Name"
                />
                {errors.name && (
                  <p style={{ color: 'red', fontSize: '14px' }}>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <CButton type="submit" color={id ? 'warning' : 'primary'}>
                  {id ? 'Update Category' : 'Add Category'}
                </CButton>
              </div>
            </CForm>
            <ToastContainer />
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  );
};

export default Add;
