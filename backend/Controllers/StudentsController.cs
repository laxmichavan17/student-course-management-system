using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public StudentsController(AppDbContext context)
        {
            _context = context;
        }

        // ======================================================
        // GET: api/Students
        // Admin + Student (VIEW ONLY)
        // ======================================================
       // [Authorize(Roles = "Admin,Student")]
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Student>>> GetStudents()
        {
            var students = await _context.Students.Include(s => s.Course).ToListAsync();

            return Ok(students);
        }

        // ======================================================
        // GET: api/Students/{id}
        // Admin + Student (VIEW ONLY)
        // ======================================================
       // [Authorize(Roles = "Admin,Student")]
        [HttpGet("{id}")]
        public async Task<ActionResult<Student>> GetStudent(int id)
        {
            var student = await _context.Students
                .Include(s => s.Course)
                .FirstOrDefaultAsync(s => s.StudentId == id);

            if (student == null)
                return NotFound("Student not found.");

            return Ok(student);
        }

        // ======================================================
        // GET: api/Students/course/{courseId}
        // Admin + Student (VIEW ONLY)
        // ======================================================
       //[Authorize(Roles = "Admin,Student")]
        [HttpGet("course/{courseId}")]
        public async Task<ActionResult<IEnumerable<Student>>> GetStudentsByCourse(int courseId)
        {
            var students = await _context.Students
                .Include(s => s.Course)
                .Where(s => s.CourseId == courseId)
                .ToListAsync();

            return Ok(students);
        }

        // ======================================================
        // POST: api/Students
        // Admin ONLY
        // ======================================================
      //[Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<ActionResult<Student>> PostStudent(Student student)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                var courseExists = await _context.Courses
                    .AnyAsync(c => c.CourseId == student.CourseId);

                if (!courseExists)
                    return BadRequest("Invalid Course ID.");

                _context.Students.Add(student);
                await _context.SaveChangesAsync();

                await transaction.CommitAsync();

                return CreatedAtAction(nameof(GetStudent),
                    new { id = student.StudentId }, student);
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        // ======================================================
        // PUT: api/Students/{id}
        // Admin ONLY
        // ======================================================
       // [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> PutStudent(int id, Student updatedStudent)
        {
            if (id != updatedStudent.StudentId)
                return BadRequest("Student ID mismatch.");

            var existingStudent = await _context.Students.FindAsync(id);

            if (existingStudent == null)
                return NotFound("Student not found.");

            var courseExists = await _context.Courses
                .AnyAsync(c => c.CourseId == updatedStudent.CourseId);

            if (!courseExists)
                return BadRequest("Invalid Course ID.");

            existingStudent.StudentName = updatedStudent.StudentName;
            existingStudent.Email = updatedStudent.Email;
            existingStudent.CourseId = updatedStudent.CourseId;

            await _context.SaveChangesAsync();

            return Ok(existingStudent);
        }

        // ======================================================
        // DELETE: api/Students/{id}
        // Admin ONLY
        // ======================================================
       // [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteStudent(int id)
        {
            var student = await _context.Students.FindAsync(id);

            if (student == null)
                return NotFound("Student not found.");

            _context.Students.Remove(student);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
