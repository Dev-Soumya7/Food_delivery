import react from 'react'
import { useSelector } from 'react-redux';
import UserDashboard from '../compoents/UserDashboard';
import OwnerDashboard from '../compoents/OwnerDashboard';
import DeliveryBoy from '../compoents/DeliveryBoy';
function Home(){
    const {userData} =useSelector(state => state.user)
    return(
        <div className='w-screen min-h-screen pt-25 flex flex-col items-center bg-[#F7F9FC]'>
            {userData.role=="user" && <UserDashboard/>}
            {userData.role == "owner" && <OwnerDashboard/>}
            {userData.role =="deliveryboy" && <DeliveryBoy/>}
        </div>
    )
}
export default Home;