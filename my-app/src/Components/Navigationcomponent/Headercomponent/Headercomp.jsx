import { menulist } from '../../../Utils/Homemenu'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import logo from '../../../assests/Images/dubailogo.png'

const Headercomp = () => {

  const navigate = useNavigate()

  return (
    <div className="flex h-[90px] px-[70px]">
      
      {/* Logo */}
      <div className="w-[20%] h-full flex items-center">
        <Link to="/" className="h-[65%] flex items-center">
          <img src={logo} alt="logo" className="h-full object-contain" />
        </Link>
      </div>

      {/* Menu */}
      <div className="flex justify-center gap-10 w-[60%] items-center">
        {menulist?.map((items, index) => {
          return (
            <NavLink
              key={index}
              to={items?.path}
              className={({ isActive }) =>
                `relative text-[15px] font-medium transition-all duration-300 ${
                  isActive ? 'text-[#4f46e5]' : 'text-[#374151]'
                } hover:text-[#4f46e5]`
              }
            >
              {items?.name}
            </NavLink>
          )
        })}
      </div>

      {/* Buttons (UNCHANGED DESIGN + ONLY FUNCTION ADDED) */}
      <div className="w-[20%] h-full flex justify-end gap-4 items-center">

        <button 
          onClick={() => navigate('/login')}
          className="text-[#4f46e5] font-medium px-4 py-2 cursor-pointer"
        >
          Login
        </button>

        <button 
          onClick={() => navigate('/signup')}
          className="bg-[#4f46e5] cursor-pointer text-white px-6 py-2 rounded-md hover:bg-[#4338ca] transition-all duration-300"
        >
          Sign Up
        </button>

      </div>
    </div>
  )
}

export default Headercomp