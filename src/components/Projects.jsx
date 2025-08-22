export default function Projects() {
  return (
    <section id="projects" className="p-10 bg-white text-center">
      <h2 className="text-3xl font-semibold mb-6">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="p-6 border rounded-lg shadow">
          <h3 className="text-xl font-bold">Complaint Management System</h3>
          <p>A full-stack system for handling complaints with MySQL and Spring Boot backend.</p>
        </div>
        <div className="p-6 border rounded-lg shadow">
          <h3 className="text-xl font-bold">E-Bike Project</h3>
          <p>Designed and developed a custom chassis & electronics for an electric bike.</p>
        </div>
      </div>
    </section>
  );
}
