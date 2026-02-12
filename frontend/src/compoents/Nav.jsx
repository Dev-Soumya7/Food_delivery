import React ,{useState} from 'react'
import { ImLocation } from "react-icons/im";
import { FaSearchLocation } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";
import {useDispatch,useSelector} from 'react-redux';
import { IoCloseSharp } from "react-icons/io5";
import {serverUrl} from '../App';
import axios from 'axios';
import {setUserData} from "../redux/userSlice"
function Nav() {
    const {userData, city} = useSelector(state=>state.user) 
    const [showInfo, setShowInfo] = useState(false)
    const [showSearch, setshowSearch] = useState(false)
    const dispatch = useDispatch()
    const handelLogOut = async ()=>{
        try {
            const result = await axios.get(`${serverUrl}/api/auth/signout`, {withCredentials:true})
            dispatch(setUserData(null))
        } catch (error) {
            console.log(error)
        }
    }
    return(
        <div className='w-full h-20 flex items-center justify-center gap-10 px-5 fixed top-0 left-0 z-50 bg-[#F7F9FC] overflow-visisble fixed '>

            {showSearch && <div className='w-[90%] h-[70px] bg-white shadow-xl rounded-lg items-center gap-[20px] flex fixed top-[80px] left-[5%] '><div className='flex items-center w-[30%] overflow-hidden gap-[10px] px-[10px] border-r-[2px] border-gray-400'>
                <ImLocation size={25} className='text-[#15616D]' />
                <div className='w-[80%] truncate text-gray-600'>{city}</div>
            </div>
            <div className='w-[80%] flex items-center gap-[10px]'><FaSearchLocation size={25} className='text-[#15616D]'/>
            <input type='text' placeholder='search for delicious food...' className='px-2.5 text-gray-700 outline-0 w-full'/>
            </div>
                </div>}
            <h1 className='text-3xl font-bold mb-2 text-[#15616D]'>Crave Cart</h1>
            <div className='md:w-[60%] lg:w-[40%] h-17.5 bg-white shadow-xl rounded-lg items-center gap-5  hidden md:flex'>
                
                <div className='flex items-center w-[30%] overflow-hidden gap-2.5 px-2.5 border-r-2 border-grey-400'>
                    <ImLocation className='w-6.25 h-6.25 text-[#15616D]' />
                    <div className='w-[80%] truncate text-gray-600'>{city}</div>
                </div>
                <div className='w-[80%] flex items-center gap-2.5'>
                    <FaSearchLocation size={25} className='text-[#15616D]'/>
                    <input type='text' placeholder='search for delicious food...' className='px-2.5 text-gray-700 outline-0 w-full'/>
                </div>
            </div>
            <div className='flex items-center gap-4'>
                {showSearch?<IoCloseSharp size={25} className='text-[#15616D]' onClick={()=>setshowSearch(false)} />:<FaSearchLocation size={25} className='text-[#15616D] md:hidden' onClick={()=>setshowSearch(true)}/>}
                
            <div className='relative cursor-pointer'>
                <LuShoppingCart size={25} className='text-[#15616D]' />
            <span className='absolute -right-2.25 -top-3 text-[#15616D]'>0</span>
            </div>
            <button className='hidden md:block px-3 py-1 rounded-lg bg-[#15616D]/10 text-[#15616D] text-sm font-medium '>
                My Orders
            </button>
            <div className='w-10 h-10 rounded-full flex items-center justify-center bg-[#15616D] text-white text-[18px] shadow-xl font-semibold curso-pointer 'onClick={()=>setShowInfo(prev=>!prev)}>{userData?.fullName.slice(0,1)}</div>
            {showInfo && <div className='fixed top-20 right-2.5 md:right-[10%] lg:right-[25%] w-[180px] bg-white shadow-2xl rounded-xl p-[20px] flex flex-col gap-[10px] z-9999'>
                <div className='text-[17px] font-semibold'>{userData.fullName}</div>
                <div className='md:hidden text-[#15616D] font-semibold cursor-pointer'>My Order</div>
                <div className='text-[#15616D] font-semibold cursor-pointer' onClick={handelLogOut}>Log Out</div>
                </div>}
            
        </div>
        </div>
        
    )
}
export default Nav;