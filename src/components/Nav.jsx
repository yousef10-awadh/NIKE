import { hamburger } from '../assets/icons'
import {headerLogo} from '../assets/images'
import { navLinks } from '../constants'
import Button from './Button'

const Nav = () => {
  return (
    <header className='w-full padding-x absolute py-8 z-10'>
      <nav className='flex justify-between items-center max-container'>
      <img src={headerLogo} alt="logo" width={128} height={33} 
            className='m-0 w-[129px] h-[29px]'
      />
      <ul className=' flex gap-20 text-lg font-medium max-lg:hidden'>
        {navLinks.map((link) => (
          <li key={link.label} >
            <a href={link.href} className='hover:text-gray-500 transition hover:font-extrabold'>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <Button
      lable='Login'
      btnType='button'
      className='max-lg:hidden block text-white bg-black'
      />
      <div className='max-lg:block hidden cursor-pointer'>
        <img src={hamburger} alt="hamburger" width={32} height={24} />
      </div>
      </nav>
    </header>
  )
}

export default Nav