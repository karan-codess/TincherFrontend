import axios from 'axios'
import React, { useEffect, useInsertionEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch, useSelector } from 'react-redux'
import { allConn } from '../utils/connectionSlice'

const Connections = () => {
    const dispatch=useDispatch()
    const data=useSelector((store)=>store.connection)
    const connection=async()=>{
        try {
            const res=await axios.get(BASE_URL+"/user/connections",{withCredentials:true})
            console.log(res)
            dispatch(allConn(res.data.data))
        } catch (error) {
            
        }
    }


    useEffect(()=>{
        connection()
    },[])


        if(!data) return
    if(data.length===0) return <h1>No connection</h1>
  return (
    <div>
        <h1>Connections</h1>
        {data && <div className='flex flex-col gap-4 max-w-3xl mx-auto '>
            {data.map((i)=>
            <div className='flex text-left items-center gap-4 border-5 bg-red-900'>
                <img className='h-20 w-20' src={i.photoUrl} alt="" />
                <div className=''>
                    <h1>{i.fName+" "+i.lName}</h1>
                    <p>{i.about}</p>
                </div>
            </div>)}
        </div>}


    </div>
  )
}

export default Connections