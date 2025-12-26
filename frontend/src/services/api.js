const API_BASE_URL = "http://localhost:5131/api";

export const getStudents = async () => {
    const response = await fetch(`${API_BASE_URL}/students`);
    if (!response.ok) throw new Error('Failed to fetch students');
    return response.json();
};

export const getCourses = async () => {
    const response = await fetch(`${API_BASE_URL}/courses`);
    if (!response.ok) throw new Error('Failed to fetch courses');
    return response.json();
};

export const addStudent = async (student) => {
    const response = await fetch(`${API_BASE_URL}/students`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(student),
    });
    if (!response.ok) {
        const error = await response.text();
        throw new Error(error || 'Failed to add student');
    }
    return response.json();
};

export const getStudentsByCourse = async (courseId) => {
    const response = await fetch(`${API_BASE_URL}/students/course/${courseId}`);
    if (!response.ok) throw new Error('Failed to fetch students by course');
    return response.json();
};
