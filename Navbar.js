import React from 'react'
import PropTypes from 'prop-types'; 
import { Link } from 'react-router-dom/cjs/react-router-dom.min';


export default function Navbar(props) {
  return (
   <>
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
  <div className="container-fluid">
    <a className="navbar-brand" href="/">{props.title}</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to='/about'>About</Link>
        </li>
       </ul>
     
     <div className={`form-check form-switch text-${props.mode === 'dark' ? '#1f2339' : '#1f2339'}`}>
  <input className="form-check-input" onClick={props.toggleMode} type="checkbox" role="switch" id="switchCheckDefault"/>
  <label className="form-check-label" htmlFor="switchCheckDefault">Enable darkmode</label>
</div>

{/* theme */}
<div className="dropdown">
  <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
    Theme
  </button>
<ul className="dropdown-menu">
  <li><button className="dropdown-item" onClick={() => props.changeTheme('#5344be')}>Blue</button></li>
  <li><button className="dropdown-item" onClick={() => props.changeTheme('#352020')}>Brown</button></li>
  <li><button className="dropdown-item" onClick={() => props.changeTheme('#204120')}>Green</button></li>
    <li><button className="dropdown-item" onClick={() => props.changeTheme('rgb(43 159 169)')}>Light green</button></li>
  <li><button className="dropdown-item" onClick={() => props.changeTheme('#c24827ff')}>Orange</button></li>
  <li><button className="dropdown-item" onClick={() => props.changeTheme('#eddf22ff')}>Yellow</button></li>
<li><button className="dropdown-item" onClick={() => props.changeTheme('#20201df1')}>Black</button></li>
</ul>
</div>
    </div>
  </div>
</nav>

   </>
  )
}

Navbar.propTypes={
     title:PropTypes.string
 };

