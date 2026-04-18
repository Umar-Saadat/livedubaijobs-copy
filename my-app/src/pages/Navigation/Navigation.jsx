import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

const Navigation = () => {

  const location = useLocation()

  // check if auth page
  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup"

  return (
    <div className="min-h-screen bg-[#f5f6fb]">

      <div>

        {/* BACKGROUND (hide on auth pages) */}
        {!isAuthPage && (
          <div className="absolute inset-0 pointer-events-none">

            <div className="absolute top-[-40px] left-[320px] w-[260px] h-[260px] border-[2px] border-[#dedcff] rotate-[18deg] rounded-[20px]"></div>
            <div className="absolute top-[150px] right-[220px] w-[260px] h-[260px] border-[2px] border-[#dcd9ff] rotate-[28deg] rounded-[22px]"></div>
            <div className="absolute bottom-[120px] left-[120px] w-[240px] h-[240px] border-[2px] border-[#e3e5ff] rotate-[18deg] rounded-[20px]"></div>
            <div className="absolute bottom-[80px] right-[90px] w-[220px] h-[220px] border-[2px] border-[#e3e5ff] rotate-[16deg] rounded-[20px]"></div>

            <div className="absolute top-[70px] left-[160px] w-[78%] h-[14px] bg-white/40 rotate-[-7deg] rounded-full"></div>
            <div className="absolute top-[260px] left-[-80px] w-[420px] h-[2px] bg-[#e4e5fb] rotate-[-28deg]"></div>
            <div className="absolute top-[360px] right-[120px] w-[380px] h-[2px] bg-[#e4e5fb] rotate-[30deg]"></div>
            <div className="absolute bottom-[210px] left-[420px] w-[320px] h-[2px] bg-[#e4e5fb] rotate-[-28deg]"></div>

            <div className="absolute top-[100px] right-[120px] w-[300px] h-[300px] rounded-full bg-[#6c63ff]/[0.05] blur-3xl"></div>
            <div className="absolute bottom-[50px] left-[100px] w-[260px] h-[260px] rounded-full bg-[#3b82f6]/[0.04] blur-3xl"></div>
          </div>
        )}

        {/* CONTENT */}
        <div className="relative z-10">

          {/* HEADER (hide on auth pages) */}
          {!isAuthPage && <Header />}

          <Outlet />
        </div>
      </div>

      {/* FOOTER (hide on auth pages) */}
      {!isAuthPage && <Footer />}
    </div>
  )
}

export default Navigation