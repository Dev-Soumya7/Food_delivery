import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { serverUrl } from '../src/App'
import { useDispatch, useSelector } from 'react-redux'
import { setCity, setUserData } from '../src/redux/userSlice'
function useGetCity(){
    const dispatch = useDispatch();
    const apiKey = import.meta.env.VITE_GEOAPIKEY;
    const {userData} = useSelector(state=>state.user)
    useEffect(()=>{
        navigator.geolocation.getCurrentPosition(async(position)=>{
            const latitude = position.coords.latitude
            const longitude = position.coords.longitude
            const result = await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&format=json&apiKey=${apiKey}`);
            dispatch(setCity(result?.data.results[0].city));
        })
    },[userData])
}
export default useGetCity