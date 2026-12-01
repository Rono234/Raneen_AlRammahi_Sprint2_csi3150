function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  if (selectedCourses.length === 0) {
    return <p>No courses selected yet.</p>;
  }

  const totalCredits = selectedCourses.reduce(
    (total, course) => total + course.credits,
    0,
  );

  const handleRemove = (courseId) => {
    onRemoveCourse(courseId);
  };

  const overloadWarning = totalCredits > 16 ? (
    <p style={{ color: "red" }}>
      Warning: Credit overload (exceeds 16 credits).
    </p>
  ) : null;

  return (
    <section>
      <ul>
        {selectedCourses.map((course) => (
          <li key={course.id}>
            {course.code} - {course.title} ({course.credits} cr)
            <button type="button" onClick={() => handleRemove(course.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p>Total Credits: {totalCredits }</p>
      {overloadWarning}
    </section>
  );
}

export default ScheduleSummary;
