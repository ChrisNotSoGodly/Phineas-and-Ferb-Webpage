import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Creators from './Creators';
import Characters from './Characters';
import News from './News';
import Specials from './Specials';
import Logo from '../img/Phineas_and_ferb_logo.webp';
import './App.css';
import {
  MDBNavbar,
  MDBNavbarNav,
  MDBNavbarItem,
  MDBNavbarLink,
  MDBNavbarToggler,
  MDBContainer,
  MDBIcon,
  MDBCollapse,
  MDBDropdown,
  MDBDropdownToggle,
  MDBDropdownMenu,
  MDBDropdownItem,
  MDBFooter, 
  MDBRow, 
  MDBCol
} from 'mdb-react-ui-kit';

function App() {
  const [showBasic, setShowBasic] = useState(false);

  return (
    <Router>
      <div>
        <MDBNavbar expand='lg' light bgColor='white'>
          <MDBContainer fluid>
            <MDBNavbarToggler
              onClick={() => setShowBasic(!showBasic)}
              aria-controls='navbarExample01'
              aria-expanded='false'
              aria-label='Toggle navigation'
            >
              <MDBIcon fas icon='bars'/>
            </MDBNavbarToggler>
            <MDBCollapse navbar show={showBasic} id="navbarExample01">
              <MDBNavbarNav className='mb-2 mb-lg-0'>
                <MDBNavbarItem active>
                  <Link to='/'>
                    <img src={Logo} alt="Home" style={{ height: '40px' }} />
                  </Link>
                </MDBNavbarItem>
                <MDBNavbarItem>
                  <MDBDropdown>
                    <MDBDropdownToggle tag='a' className='nav-link' role='button'>
                      Characters
                    </MDBDropdownToggle>
                    <MDBDropdownMenu>
                      <MDBDropdownItem link href='/characters#main-gang'>The Main Gang</MDBDropdownItem>
                      <MDBDropdownItem link href='/characters#teens'>The Teens</MDBDropdownItem>
                      <MDBDropdownItem link href='/characters#adults'>The Adults</MDBDropdownItem>
                      <MDBDropdownItem link href='/characters#fireside-girls'>The Fireside Girls</MDBDropdownItem>
                      <MDBDropdownItem link href='/characters#owca'>The O.W.C.A.</MDBDropdownItem>
                    </MDBDropdownMenu>
                  </MDBDropdown>
                </MDBNavbarItem>
                <MDBNavbarItem>
                  <MDBNavbarLink href='/creators'>Creators</MDBNavbarLink>
                </MDBNavbarItem>
                <MDBNavbarItem>
                  <MDBNavbarLink href='/news'>News</MDBNavbarLink>
                </MDBNavbarItem>
                <MDBNavbarItem>
                  <MDBNavbarLink href='/specials'>Specials</MDBNavbarLink>
                </MDBNavbarItem>
              </MDBNavbarNav>
            </MDBCollapse>
          </MDBContainer>
        </MDBNavbar>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/creators" element={<Creators />} />
          <Route path="/news" element={<News />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/specials" element={<Specials />} />
        </Routes>
        <MDBFooter bgColor='light' className='text-center text-lg-start text-muted'>
          <section className='d-flex justify-content-center justify-content-lg-between p-4 border-bottom'>
            <div className='me-5 d-none d-lg-block'>
              <span>Get connected with us on social networks:</span>
            </div>
            <div>
              <a href='https://www.facebook.com/p/Phineas-and-Ferb-100076271410223/' className='me-4 text-reset'>
                <MDBIcon fab icon="facebook-f" />
              </a>
              <a href='https://twitter.com/FerbTV' className='me-4 text-reset'>
                <MDBIcon fab icon="twitter" />
              </a>
              <a href='https://www.instagram.com/phineasandferb/?hl=en' className='me-4 text-reset'>
                <MDBIcon fab icon="instagram" />
              </a>
              <a href='https://www.tiktok.com/@phineasandferb' className='me-4 text-reset'>
                <MDBIcon fab icon="tiktok" />
              </a>
            </div>
          </section>
          <section className=''>
            <MDBContainer className='text-center text-md-start mt-5'>
              <MDBRow className='mt-3'>
                <MDBCol md="3" lg="4" xl="3" className='mx-auto mb-4'>
                  <h6 className='text-uppercase fw-bold mb-4'>
                    <MDBIcon className="me-3" /> {/* Replace with Walt Disney Logo */}
                    Walt Disney Company
                  </h6>
                  <p>
                  Disney is where imagination comes to life, 
                  creating timeless stories, unforgettable adventures, 
                  and magical experiences for all ages. Celebrate the 
                  joy and wonder that only Disney can bring!
                  </p>
                </MDBCol>
                <MDBCol md="2" lg="2" xl="2" className='mx-auto mb-4'>
                  <h6 className='text-uppercase fw-bold mb-4'>Products</h6>
                  <p>
                    <a href='#!' className='text-reset'>
                      Angular
                    </a>
                  </p>
                  <p>
                    <a href='#!' className='text-reset'>
                      React
                    </a>
                  </p>
                  <p>
                    <a href='#!' className='text-reset'>
                      Vue
                    </a>
                  </p>
                  <p>
                    <a href='#!' className='text-reset'>
                      Laravel
                    </a>
                  </p>
                </MDBCol>
                <MDBCol md="3" lg="2" xl="2" className='mx-auto mb-4'>
                  <h6 className='text-uppercase fw-bold mb-4'>Useful links</h6>
                  <p>
                    <a href='#!' className='text-reset'>
                      Pricing
                    </a>
                  </p>
                  <p>
                    <a href='#!' className='text-reset'>
                      Settings
                    </a>
                  </p>
                  <p>
                    <a href='#!' className='text-reset'>
                      Orders
                    </a>
                  </p>
                  <p>
                    <a href='#!' className='text-reset'>
                      Help
                    </a>
                  </p>
                </MDBCol>
                <MDBCol md="4" lg="3" xl="3" className='mx-auto mb-md-0 mb-4'>
                  <h6 className='text-uppercase fw-bold mb-4'>Contact</h6>
                  <p>
                    <MDBIcon icon="home" className="me-2" />
                    New York, NY 10012, US
                  </p>
                  <p>
                    <MDBIcon icon="envelope" className="me-3" />
                    info@example.com
                  </p>
                  <p>
                    <MDBIcon icon="phone" className="me-3" /> + 01 234 567 88
                  </p>
                  <p>
                    <MDBIcon icon="print" className="me-3" /> + 01 234 567 89
                  </p>
                </MDBCol>
              </MDBRow>
            </MDBContainer>
          </section>
          <div className='text-center p-4' style={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}>
            © 2025 Copyright:
            <a className='text-reset fw-bold' href='https://mdbootstrap.com/'>
                 MDBootstrap.com
            </a>
          </div>
        </MDBFooter>
      </div>
    </Router>
  );
}

export default App;