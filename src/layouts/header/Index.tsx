import { NavLink } from 'react-router-dom'
import SearchBox from '../../components/searchbar/Index'
import UserLog from '../../components/userLog/Index'
import Logo from '../../assets/images/logo.png'

const Header = () => {
    return (
        <header className='py-3 border-b border-gray-200 bg-white'>
            <div className='container flex items-center gap-2 px-10'>
                <div className='w-60'>
                    <NavLink to="/">
                        <img src={Logo} alt="Logo" className='w-60' />
                    </NavLink>
                </div>
                <nav className='flex grow items-center gap-2 *:text-xs *:uppercase *:leading-none'>
                    <NavLink 
                        to="/product-list" 
                        className={({ isActive }) => isActive ? "active-class" : "normal-class"}
                    >
                        Men
                    </NavLink>
                    <NavLink 
                        to="/dashboard" 
                        className={({ isActive }) => isActive ? "active-class" : "normal-class"}
                    >
                        Women
                    </NavLink>
                    <NavLink 
                        to="/dashboard" 
                        className={({ isActive }) => isActive ? "active-class" : "normal-class"}
                    >
                        Kids
                    </NavLink>
                </nav>
                <div className='w-75'>
                    <SearchBox placeholder='Search...'  />
                </div>
                <div>
                    <UserLog />
                </div>
            </div>
        </header>
    )
}

export default Header
