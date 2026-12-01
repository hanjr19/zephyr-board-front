import { Outlet, useLocation } from 'react-router-dom';
import React from 'react'
import Header from '../Header'
import Footer from '../Footer';
import { AUTH_PATH } from '../../constant';


// component : 컴포넌트
export default function Container() {
  
    //  state : 현재 페이지의 path name 상태
    const { pathname } = useLocation();

    
  
    // render : 렌더링
    return (
        <>
            <Header />
            <Outlet />
            { pathname !== AUTH_PATH() && <Footer /> }
        </>
  )
}
