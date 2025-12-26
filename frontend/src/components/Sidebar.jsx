import React from 'react';
import { Nav } from 'react-bootstrap';
import { FaHome, FaUserGraduate, FaBook, FaChalkboardTeacher, FaCog, FaBars } from 'react-icons/fa';

const Sidebar = () => {
    return (
        <div className="d-flex flex-column h-100 p-3 text-white" style={{ width: '250px', backgroundColor: '#1e293b' }}>
            <div className="d-flex align-items-center mb-4 text-decoration-none text-white">
                <FaBars className="me-2" size={20} />
                <span className="fs-4 fw-bold">EduAdmin</span>
            </div>
            <Nav className="flex-column w-100">
                <Nav.Link href="#" className="text-white mb-2 d-flex align-items-center">
                    <FaHome className="me-2" /> Dashboard
                </Nav.Link>
                <Nav.Link href="#" className="text-white mb-2 d-flex align-items-center">
                    <FaUserGraduate className="me-2" /> Students
                </Nav.Link>
                <Nav.Link href="#" className="text-white mb-2 d-flex align-items-center">
                    <FaBook className="me-2" /> Courses
                </Nav.Link>
                <Nav.Link href="#" className="text-white mb-2 d-flex align-items-center">
                    <FaChalkboardTeacher className="me-2" /> Enrollments
                </Nav.Link>
                <Nav.Link href="#" className="text-white mb-2 d-flex align-items-center">
                    <FaCog className="me-2" /> Settings
                </Nav.Link>
            </Nav>
        </div>
    );
};

export default Sidebar;
