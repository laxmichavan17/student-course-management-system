using Microsoft.EntityFrameworkCore;
using Backend.Models;

namespace Backend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Student> Students { get; set; }
        public DbSet<Course> Courses { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // 1️⃣ CourseCode must be UNIQUE
            modelBuilder.Entity<Course>()
                .HasIndex(c => c.CourseCode)
                .IsUnique();
            
            // 2️⃣ Student Email must be UNIQUE
            modelBuilder.Entity<Student>()
                .HasIndex(s => s.Email)
                .IsUnique();

            // 2️⃣ Student → Course relationship with DELETE RESTRICTION
            modelBuilder.Entity<Student>()
                .HasOne(s => s.Course)
                .WithMany(c => c.Students)
                .HasForeignKey(s => s.CourseId)
                .OnDelete(DeleteBehavior.Restrict);

            // 3️⃣ Seed Data (NOW CORRECT)
            modelBuilder.Entity<Course>().HasData(
                new Course { CourseId = 1, CourseName = "IT & Software", CourseCode = "IT101", CourseDuration = "6 Months" },
                new Course { CourseId = 2, CourseName = "Programming", CourseCode = "PR202", CourseDuration = "4 Months" },
                new Course { CourseId = 3, CourseName = "Networking", CourseCode = "NT303", CourseDuration = "3 Months" }
            );
        }
    }
}
