function About() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-8">
      <div className="flex-1">
        <h2 className="text-4xl font-extrabold text-blue-600 mb-3">About Me</h2>
        <p className="text-lg mb-3">
          React & Full Stack Developer with 2+ years of hands-on experience building modern, responsive web apps for e-commerce and enterprise platforms.
        </p>
        <p className="mb-3">
          Skilled in <span className="font-semibold text-blue-600">React.js</span> (Hooks, Context API), <span className="font-semibold text-blue-600">Node.js</span>, <span className="font-semibold text-blue-600">PostgreSQL</span>, <span className="font-semibold text-blue-600">MongoDB</span>, <span className="font-semibold text-blue-600">Tailwind CSS</span>, and cloud solutions. Delivered 30% faster UIs, streamlined workflows, and secured payment integrations for enterprise clients.
        </p>
        <p className="mb-6">
          I love transforming requirements into scalable solutions and mentoring peers in clean coding and collaborative development.
        </p>
        <a
          href="https://www.linkedin.com/in/amuthan-m06/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition text-lg font-semibold shadow"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-6 h-6 mr-2">
            <path d="M17.23 7.34C15.21 7.34 13.97 8.23 13.4 9.07V7.56H10.56V16.53H13.4V11.77C13.4 10.71 13.69 9.97 14.95 9.97C16.16 9.97 16.43 10.63 16.43 11.83V16.53H19.26V11.44C19.26 9.27 18.08 7.34 17.23 7.34ZM6.47 7.56H3.67V16.53H6.47V7.56ZM5.07 6.45C4.26 6.45 3.7 5.85 3.7 5.14C3.7 4.41 4.26 3.8 5.07 3.8C5.88 3.8 6.43 4.41 6.43 5.14C6.43 5.85 5.88 6.45 5.07 6.45ZM21.75 0H2.23C1 0 0 1 0 2.23V21.75C0 22.98 1 24 2.23 24H21.75C22.98 24 24 22.98 24 21.75V2.23C24 1 22.98 0 21.75 0ZM21.75 21.75H2.23V2.23H21.75V21.75Z" />
          </svg>
          Connect on LinkedIn
        </a>
      </div>
    </div>
  );
}
export default About;
