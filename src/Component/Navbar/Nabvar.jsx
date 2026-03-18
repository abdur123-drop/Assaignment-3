import React from 'react';
import { NavLink } from 'react-router';
import './Navbar.css'
import NavLogo from '../../assets/logo.png'
import { Github } from 'lucide-react';

const Nabvar = () => {
    return (
        <div className='bg-base-100 shadow-sm'>
            <div className="navbar max-w-11/12 mx-auto">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-4">
        <NavLink to={'/'}>Home</NavLink>
      <NavLink to={'/apps'}>Apps</NavLink>
      <NavLink to={'/installation'}>Installation</NavLink>
      </ul>
    </div>
    <div className='flex items-center'>
        <img className='w-10' src={NavLogo} alt="" />
        <a className="text-xl font-bold text-[#632EE3]">HERO.IO</a>
    </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal gap-4">
      <NavLink to={'/'}>Home</NavLink>
      <NavLink to={'/apps'}>Apps</NavLink>
      <NavLink to={'/installation'}>Installation</NavLink>
    </ul>
  </div>
  <div className="navbar-end">
    <a target='_blank' href='https://github.com/abdur123-drop' className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white"><Github /> Contribute</a>
  </div>
</div>
        </div>
    );
};

export default Nabvar;