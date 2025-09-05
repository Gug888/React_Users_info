import React, { useEffect } from "react";
import { User, selectUser } from "../../features/users/usersSlice";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { getAllUsersThunk } from "../../features/users/usersApi";
import { MyTable } from "../style";
import {Link} from 'react-router-dom'


export const ShowUser:React.FC=React.memo(():JSX.Element=>{
    const {arrUser}=useAppSelector(selectUser)
    const dispatch=useAppDispatch()
    useEffect(()=>{
        dispatch(getAllUsersThunk())
    },[])
    return(<div>
        <h1>Show User</h1>
        <MyTable>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>City</th>
                    <th>Street</th>
                </tr>
            </thead>
            <tbody>
                {arrUser.map((el:User)=>{
                    return(<tr key={el.id}>
                        <td><Link to={'/seeuser/'+el.id}>{el.name} </Link></td>
                        <td>{el.username}</td>
                        <td>{el.email}</td>
                        <td>{el.address?.city}</td>
                        <td>{el.address?.street}</td>
                       
                    </tr>)
                })}
            </tbody>
        </MyTable>

    </div>)
})