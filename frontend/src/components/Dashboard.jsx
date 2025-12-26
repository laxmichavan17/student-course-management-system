import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Carousel, Table, Badge } from 'react-bootstrap';
import { FaUserPlus, FaEdit, FaChevronRight, FaChevronLeft } from 'react-icons/fa';
import StudentModal from './StudentModal';
import { getStudents, getCourses, getStudentsByCourse } from '../services/api';

const Dashboard = () => {
    const [showModal, setShowModal] = useState(false);
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCourseId, setSelectedCourseId] = useState(null);
    const [enrollments, setEnrollments] = useState([]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [studentsData, coursesData] = await Promise.all([
                getStudents(),
                getCourses()
            ]);
            setStudents(studentsData);
            setCourses(coursesData);

            if (coursesData.length > 0) {
                setSelectedCourseId(coursesData[0].courseId);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        if (selectedCourseId) {
            getStudentsByCourse(selectedCourseId)
                .then(data => setEnrollments(data))
                .catch(console.error);
        }
    }, [selectedCourseId]);

    const handleStudentAdded = () => {
        fetchData(); // Refresh data
        setShowModal(false);
    };

    return (
        <Container fluid className="p-4" style={{ backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
            <h2 className="mb-4 text-dark">Dashboard</h2>

            <Row className="mb-4">
                {/* C1: Total Students Count */}
                <Col md={3} className="mb-3">
                    <Card className="h-100 shadow-sm border-0 rounded-4">
                        <Card.Body className="d-flex flex-column align-items-center justify-content-center">
                            <h5 className="text-muted">Total Students</h5>
                            <h1 className="display-4 fw-bold text-primary">{students.length}</h1>
                        </Card.Body>
                    </Card>
                </Col>

                {/* C3: Course Slider */}
                <Col md={9} className="mb-3">
                    <Card className="h-100 shadow-sm border-0 rounded-4 p-3 font-weight-bold">
                        <h5 className="mb-3">Start Courses <FaChevronRight className="float-end text-muted" size={12} /></h5>
                        <Row className="flex-nowrap overflow-auto" style={{ scrollbarWidth: 'none' }}>
                            {courses.map((course) => (
                                <Col key={course.courseId} md={4} className="mb-2">
                                    <Card
                                        className={`border-0 shadow-sm h-100 ${selectedCourseId === course.courseId ? 'bg-primary text-white' : 'bg-white'}`}
                                        style={{ minWidth: '200px', cursor: 'pointer' }}
                                        onClick={() => setSelectedCourseId(course.courseId)}
                                    >
                                        <Card.Body>
                                            <Badge bg="light" text="dark" className="mb-2">{course.courseCode}</Badge>
                                            <Card.Title className="fs-6">{course.courseName}</Card.Title>
                                            <div className="d-flex justify-content-between align-items-center mt-3">
                                                <small className={selectedCourseId === course.courseId ? 'text-white-50' : 'text-muted'}>{course.courseDuration}</small>
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Row className="mb-4">
                {/* C2: Selected Student Details (Just showing list for now or first student) */}
                <Col md={6} className="mb-3">
                    <Card className="h-100 shadow-sm border-0 rounded-4">
                        <Card.Header className="bg-white border-0 fw-bold fs-5">Recent Student Details</Card.Header>
                        <Card.Body>
                            {students.length > 0 ? (
                                <div>
                                    <Row className="mb-2">
                                        <Col xs={4} className="text-muted">Name:</Col>
                                        <Col xs={8} className="fw-medium">{students[students.length - 1].studentName}</Col>
                                    </Row>
                                    <Row className="mb-2">
                                        <Col xs={4} className="text-muted">Email:</Col>
                                        <Col xs={8} className="fw-medium">{students[students.length - 1].email}</Col>
                                    </Row>
                                    <Row className="mb-2">
                                        <Col xs={4} className="text-muted">Course:</Col>
                                        <Col xs={8} className="fw-medium">{students[students.length - 1].course?.courseName || 'N/A'}</Col>
                                    </Row>
                                </div>
                            ) : (
                                <p className="text-muted">No students available.</p>
                            )}
                        </Card.Body>
                    </Card>
                </Col>

                {/* C6: Enrollment / Batch Info */}
                <Col md={6} className="mb-3">
                    <Card className="h-100 shadow-sm border-0 rounded-4">
                        <Card.Header className="bg-white border-0 fw-bold fs-5 d-flex justify-content-between">
                            Enrollments (Active Course)
                        </Card.Header>
                        <Card.Body style={{ maxHeight: '300px', overflowY: 'auto' }}>
                            {enrollments.length > 0 ? enrollments.map(e => (
                                <div key={e.studentId} className="d-flex align-items-center p-2 mb-2 bg-light rounded-3">
                                    <div className="bg-primary rounded-circle p-2 me-3 text-white d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                        {e.studentName.charAt(0)}
                                    </div>
                                    <div>
                                        <h6 className="mb-0">{e.studentName}</h6>
                                        <small className="text-muted">{e.email}</small>
                                    </div>
                                </div>
                            )) : <p className="text-muted">No students enrolled in this course.</p>}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                {/* C4: Course List */}
                <Col md={8} className="mb-3">
                    <Card className="h-100 shadow-sm border-0 rounded-4">
                        <Card.Header className="bg-white border-0 fw-bold fs-5">All Courses</Card.Header>
                        <Card.Body>
                            <Table hover responsive borderless>
                                <thead>
                                    <tr className="text-muted small">
                                        <th>Name</th>
                                        <th>Code</th>
                                        <th>Duration</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {courses.map(c => (
                                        <tr key={c.courseId}>
                                            <td className="fw-medium">{c.courseName}</td>
                                            <td>{c.courseCode}</td>
                                            <td>{c.courseDuration}</td>
                                            <td><Badge bg="success" pill>Active</Badge></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>

                {/* C5: Actions */}
                <Col md={4} className="mb-3">
                    <Card className="h-100 shadow-sm border-0 rounded-4 text-center">
                        <Card.Header className="bg-white border-0 fw-bold fs-5">Quick Actions</Card.Header>
                        <Card.Body className="d-flex flex-column justify-content-center">
                            <Button
                                variant="primary"
                                size="lg"
                                className="mb-3 w-100 rounded-pill d-flex align-items-center justify-content-center"
                                onClick={() => setShowModal(true)}
                            >
                                <FaUserPlus className="me-2" /> Add Student
                            </Button>
                            <Button variant="outline-dark" size="lg" className="w-100 rounded-pill d-flex align-items-center justify-content-center">
                                <FaEdit className="me-2" /> Assign Course
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <StudentModal show={showModal} handleClose={() => setShowModal(false)} refreshData={handleStudentAdded} />
        </Container>
    );
};

export default Dashboard;
