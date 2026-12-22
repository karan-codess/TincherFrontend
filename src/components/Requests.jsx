import axios from 'axios'
import React, { useEffect, useInsertionEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { allRequest, clearAll } from '../utils/requestSlice'

const Requests = () => {
    const dispatch=useDispatch()
    const data=useSelector((store)=>store.request)
    const request=async()=>{
        try {
            const res=await axios.get(BASE_URL+"/user/requests",{withCredentials:true})
            console.log(res)
            dispatch(allRequest(res.data.list))
        } catch (error) {
            
        }
    }

    const handleRequest=async(status,fromUserId)=>{
        try {
            const res=await axios.post(BASE_URL+"/request/review/"+status+"/"+fromUserId,{},{withCredentials:true})
            dispatch(clearAll(fromUserId))
        } catch (error) {
            
        }
    }


    useEffect(()=>{
        request()
    },[])


    if(!data) return
    if(data.length===0) return <h1>No request</h1>
  return (
    <div>
        <h1>Requests</h1>
        {data && <div className='flex flex-col gap-4 max-w-3xl mx-auto '>
            {data.map((i)=>{
                const {photoUrl,fName,lName,about}=i.fromUserId
                return(
            <div className='flex text-left items-center gap-4 border-5 bg-red-900'>
                <img className='h-20 w-20' src={photoUrl} alt="" />
                <div className=''>
                    <h1>{fName+" "+lName}</h1>
                    <p>{about}</p>
                </div>
                <div className='flex gap-10 ml-auto'>
                    <button className=' bg-yellow-500  border px-3 py-1' onClick={()=>handleRequest("rejected",i._id)}>Reject</button>
                    <button className=' bg-yellow-500  border px-3 py-1' onClick={()=>handleRequest("accepted",i._id)}>Accept</button>
                </div>
            </div>)})}
        </div>}

    </div>
  )
}

export default Requests