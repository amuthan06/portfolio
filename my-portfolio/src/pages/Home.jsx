function Home() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="background absolute inset-0 w-full h-full bg-cover bg-center scale-100 transition-transform duration-1000 ease-out"
           style={{ backgroundImage: "url('/home-bg.png')" }}>
      </div>

      <div className="relative z-10 flex items-center justify-center h-full bg-black bg-opacity-40">
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to My Portfolio</h1>
          <p className="text-lg md:text-xl">I'm a passionate React & Full Stack Developer building modern, responsive web applications.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;

