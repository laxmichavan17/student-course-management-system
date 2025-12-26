/* =========================================================
   DATABASE SCHEMA – STUDENT & COURSE MANAGEMENT
   ========================================================= */

/* ---------------------------
   COURSES TABLE
   --------------------------- */
CREATE TABLE Courses (
    CourseId INT IDENTITY(1,1) PRIMARY KEY,
    CourseName NVARCHAR(100) NOT NULL,
    CourseCode NVARCHAR(20) NOT NULL UNIQUE,
    CourseDuration INT NOT NULL   -- duration in months/weeks
);
GO

/* ---------------------------
   STUDENTS TABLE
   --------------------------- */
CREATE TABLE Students (
    StudentId INT IDENTITY(1,1) PRIMARY KEY,
    StudentName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(200) NOT NULL,
    CourseId INT NOT NULL,
    CONSTRAINT FK_Students_Courses
        FOREIGN KEY (CourseId)
        REFERENCES Courses(CourseId)
        ON DELETE NO ACTION   -- RESTRICT DELETE
);
GO

/* ---------------------------
   SEED DATA FOR COURSES
   --------------------------- */
INSERT INTO Courses (CourseName, CourseCode, CourseDuration)
VALUES
    ('IT & Software', 'IT101', 6),
    ('Programming', 'PR202', 4),
    ('Networking', 'NT303', 3);
GO

/* =========================================================
   STORED PROCEDURE – ADD STUDENT (OPTIONAL BONUS)
   ========================================================= */
CREATE PROCEDURE AddStudent
    @Name NVARCHAR(100),
    @Email NVARCHAR(200),
    @CourseId INT
AS
BEGIN
    -- Validate course existence
    IF NOT EXISTS (SELECT 1 FROM Courses WHERE CourseId = @CourseId)
    BEGIN
        THROW 50001, 'Course does not exist', 1;
    END

    -- Insert student
    INSERT INTO Students (StudentName, Email, CourseId)
    VALUES (@Name, @Email, @CourseId);
END;
GO
