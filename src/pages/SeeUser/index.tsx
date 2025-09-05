import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { getUserByIdThunk } from "../../features/users/usersApi";
import { NavLink, useParams } from "react-router-dom";
import { Album, selectUser } from "../../features/users/usersSlice";
import { log } from "console";

export const SeeUser:React.FC=React.memo(():JSX.Element=>{
    const dispatch=useAppDispatch()
    const {arr}=useAppSelector(selectUser)
    // console.log(arr);    
    const params=useParams()
    // console.log(params.id);
    
    useEffect(()=>{
        
   if(params.id){
       dispatch(getUserByIdThunk(+params.id))

   }     
        
    },[params])
    return(<div>
        <table border={1}>
            <thead>
                <tr>
                    <th>Title</th>
                </tr>
            </thead>
            <tbody>
                {arr?.map((el:any)=>{
                    return(<tr key={el.id}>
                        <td><NavLink to={'/seephoto/'+el.userId}>{el.title}</NavLink></td>
                    </tr>)
                })}
            </tbody>
        </table>
    </div>)
})