import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { CButton} from '@coreui/react'
import { useNavigate } from 'react-router-dom';
import { Slide, toast, ToastContainer } from 'react-toastify';
const Profile = () => {
const [userData, setUserData] = useState();
const redirect = useNavigate()
      const getProfileInfo=()=>{
           const token = localStorage.getItem("token") 

        const header = {
            headers:{
                Authorization: `Bearer ${token}`
            }
        }
        axios.get('https://api.escuelajs.co/api/v1/auth/profile', header)
        .then((res)=>{
            setUserData(res.data)
            console.log("Profile info", res.data)
        })
        .catch((err)=>{
            console.log("Error while fetching profile info", err)
        })
    }
    const handlelogout=()=>{
        localStorage.removeItem("token")
        // alert("Logout Successful")
        toast.success("Logout SuccessFull", {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true, 
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light", 
        transition: Slide
      })
        setTimeout(() => {
            redirect('/login')
        }, 3000);
    }

      useEffect(() => {
    getProfileInfo();
  }, [])
  return (
    <>
      <div className='mt-4 p-3 bg-white rounded shadow-sm text-dark'>
        <p>This is Profile Page</p>
       
        <div>
        <p>Name: {userData?.name || "N/A"}</p>
        <p>Email: {userData?.email || "N/A"}</p>
        <p>Role: {userData?.role || "N/A"}</p>
        <p>Created At: {new Date(userData?.creationAt).toLocaleString()}</p>
        <img
            src={userData?.avatar}
            alt="Avatar"
            width={120}
            height={120}
            style={{ borderRadius: "50%", marginTop: "10px" }}
        />
        </div>

        <button className='btn btn-primary' 
        onClick={handlelogout}>
            Logout
        </button>
      </div>
      {/* <ToastContainer/> */}
    </>
  )
}

export default Profile
