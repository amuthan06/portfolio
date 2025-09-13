import { useState } from "react";

function ProjectCard({ title, description, techStack }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="bg-white rounded-2xl shadow-xl border transition-all duration-300 w-96 h-64 flex items-center justify-center cursor-pointer relative overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${hovered ? "opacity-0" : "opacity-100"}`}>
        <h3 className="text-3xl font-bold text-blue-600">{title}</h3>
      </div>
      <div className={`absolute inset-0 bg-white flex flex-col items-center justify-center px-8 text-center transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-0"}`}>
        <p className="mb-4 text-lg text-gray-700">{description}</p>
        <div className="flex flex-wrap gap-3 justify-center">
          {techStack.map((tech, i) => (
            <span key={i} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
export default ProjectCard;
