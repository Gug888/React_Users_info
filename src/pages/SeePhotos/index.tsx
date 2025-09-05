import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { getPhotoByIdThunk } from "../../features/users/usersApi";
import { Photo, selectUser } from "../../features/users/usersSlice";


export const SeePhoto=React.memo(():JSX.Element=>{
    const params=useParams()
    const {user}=useAppSelector(selectUser)

    // console.log(params.id);
    const dispatch=useAppDispatch()
    useEffect(()=>{
        if(params.id){
    dispatch(getPhotoByIdThunk(Number(params.id)))                
        }
          
        
    },[params])
    return(<div>
       <ol >
       {user.map((el:Photo)=>{
        
           if(el.albumId==Number(params.id)){
            return(<li key={el.id}><img src={el.thumbnailUrl}/></li>)
           }
        })}
  
       </ol>
       
    </div>)
})