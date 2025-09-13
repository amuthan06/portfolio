import ProjectCard from '../components/ProjectCard';

function Projects() {
  const projects = [
    {
      title: "Ecom",
      description: "Full-featured e-commerce platform with Razorpay integration. Real-time payments, inventory, and digital invoices.",
      techStack: ["React", "Node.js", "PostgreSQL"]
    },
    {
      title: "Inventory",
      description: "Bulk upload, RFID stock tracking, and API workflows. Improved tracking accuracy and reduced manual effort.",
      techStack: ["React", "Fastify", "Supabase"]
    },
    {
      title: "HRMS",
      description: "Enhanced onboarding, payroll, and attendance, delivering 30% faster submissions for HR teams.",
      techStack: ["React", "Tailwind CSS", "PostgreSQL"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-16 px-12">
      <h2 className="text-4xl font-extrabold text-blue-600 mb-10 text-left">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
        {projects.map((proj, idx) => (
          <ProjectCard key={idx} {...proj} />
        ))}
      </div>
    </div>
  );
}
export default Projects;
