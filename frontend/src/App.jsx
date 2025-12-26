import { useState } from 'react'
import { Offcanvas } from 'react-bootstrap';
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'

function App() {
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);

  return (
    <div className="d-flex overflow-hidden">
      {/* Desktop Sidebar (visible on large screens) */}
      <div className="d-none d-lg-block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar (Offcanvas) */}
      <Offcanvas show={showMobileSidebar} onHide={() => setShowMobileSidebar(false)} className="bg-dark text-white" style={{ width: '250px' }}>
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="p-0">
          <Sidebar />
        </Offcanvas.Body>
      </Offcanvas>

      {/* Main Content */}
      <div className="d-flex flex-column flex-grow-1" style={{ height: '100vh', overflowY: 'auto' }}>
        <Header onToggle={() => setShowMobileSidebar(true)} />
        <Dashboard />
      </div>
    </div>
  )
}

export default App
