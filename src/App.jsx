export default function App() {
  return (
    <div
      className="
        bg-black
        text-white
        min-h-screen
        overflow-hidden
        bg-cover
        bg-center
        relative
      "
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=1600&auto=format&fit=crop')",
      }}
    >

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-green-500/10 blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[180px]" />

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

          <h1 className="text-2xl font-black tracking-widest text-green-400 drop-shadow-[0_0_15px_#22c55e]">
            HESHAN
          </h1>

          <ul className="hidden md:flex gap-10 text-sm text-gray-300">
            <li className="hover:text-green-400 cursor-pointer duration-300">HOME</li>
            <li className="hover:text-green-400 cursor-pointer duration-300">ABOUT</li>
            <li className="hover:text-green-400 cursor-pointer duration-300">SKILLS</li>
            <li className="hover:text-green-400 cursor-pointer duration-300">CONTACT</li>
          </ul>

        </div>
      </nav>

      {/* HERO */}
      <section className="relative z-10 max-w-7xl mx-auto min-h-screen flex flex-col lg:flex-row justify-between items-center px-8 pt-40">

        {/* LEFT */}
        <div className="max-w-3xl">

          <p className="text-green-400 tracking-[6px] mb-6">
            👋 HELLO, I'M
          </p>

          <div className="
            inline-block
            border-4 border-green-400
            px-10 py-8
            rounded-2xl
            bg-black/40
            shadow-[0_0_25px_#22c55e]
            backdrop-blur-xl
          ">

            <h1 className="text-6xl md:text-7xl font-black leading-tight">

              <span className="text-green-400 tracking-wider drop-shadow-[0_0_30px_#22c55e]">
                HESHAN
              </span>

              <br />

              <span className="text-cyan-400 tracking-wider drop-shadow-[0_0_30px_#22d3ee]">
                JEEWANTHA
              </span>

            </h1>

          </div>

          <h2 className="text-3xl md:text-4xl font-bold mt-10 text-gray-200">
            Computer Science Undergraduate
          </h2>

          <p className="text-gray-400 text-lg mt-4">
            Eastern University, Sri Lanka
          </p>

          <p className="text-gray-400 text-lg">
            Trincomalee Campus
          </p>

          {/* TAGS */}
          <div className="flex flex-wrap gap-4 mt-10">
            <span className="px-5 py-3 rounded-full bg-green-400/10 border border-green-400 text-green-400">
              Aspiring Data Scientist
            </span>

            <span className="px-5 py-3 rounded-full bg-cyan-400/10 border border-cyan-400 text-cyan-400">
              AI & Machine Learning
            </span>

            <span className="px-5 py-3 rounded-full bg-white/10 border border-white/10 text-gray-300">
              Full-Stack Development
            </span>
          </div>

          <p className="text-gray-400 text-lg leading-9 mt-10 max-w-2xl">
            Passionate about building intelligent and data-driven solutions through Artificial Intelligence,
            Machine Learning and modern web technologies.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-6 mt-12 flex-wrap">

            <button className="px-10 py-4 rounded-full bg-green-400 text-black font-bold hover:scale-105 duration-300 shadow-[0_0_25px_#22c55e]">
              VIEW PROJECTS
            </button>

            <button className="px-10 py-4 rounded-full border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black duration-300">
              CONTACT
            </button>

          </div>

        </div>

        {/* RIGHT */}
        <div className="relative mt-24 lg:mt-0">

          <div className="absolute inset-0 bg-green-400/20 blur-[120px]" />

          <div className="relative bg-white/5 border border-white/10 rounded-[40px] p-6 backdrop-blur-xl">

            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop"
              className="w-[350px] md:w-[450px] rounded-[30px]"
            />

          </div>

        </div>

      </section>

     {/* ABOUT */}
<section className="relative z-10 max-w-7xl mx-auto px-8 py-32">

  <h2 className="text-6xl font-black mb-20 text-center text-green-400">
    ABOUT
  </h2>

  <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 backdrop-blur-xl">

    <p className="text-gray-400 text-lg leading-10">

      I am a Computer Science undergraduate
      at Eastern University, Sri Lanka.

      <br />
      <br />

      Passionate about building intelligent
      and data-driven solutions through
      Artificial Intelligence, Machine Learning,
      and modern web technologies.

    </p>

  </div>

</section>

      {/* SKILLS */}
<section className="relative z-10 max-w-7xl mx-auto px-8 py-32">

  <h2 className="text-6xl font-black mb-20 text-center text-cyan-400">
    SKILLS
  </h2>

  <div className="max-w-4xl mx-auto space-y-8">

    {/* Python */}
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-green-400 font-bold">Python</span>
        <span className="text-white">95%</span>
      </div>

      <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full w-[95%] bg-green-400 shadow-[0_0_20px_#00ff88]"></div>
      </div>
    </div>

    {/* Java */}
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-cyan-400 font-bold">Java</span>
        <span className="text-white">85%</span>
      </div>

      <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full w-[85%] bg-cyan-400 shadow-[0_0_20px_#00d9ff]"></div>
      </div>
    </div>

    {/* React */}
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-green-400 font-bold">React</span>
        <span className="text-white">90%</span>
      </div>

      <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full w-[90%] bg-green-400 shadow-[0_0_20px_#00ff88]"></div>
      </div>
    </div>

    {/* Machine Learning */}
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-cyan-400 font-bold">Machine Learning</span>
        <span className="text-white">88%</span>
      </div>

      <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full w-[88%] bg-cyan-400 shadow-[0_0_20px_#00d9ff]"></div>
      </div>
    </div>

    {/* Data Science */}
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-green-400 font-bold">Data Science</span>
        <span className="text-white">85%</span>
      </div>

      <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full w-[85%] bg-green-400 shadow-[0_0_20px_#00ff88]"></div>
      </div>
    </div>

  </div>
</section>

      {/* TOOLS */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-32">

        <h2 className="text-6xl font-black mb-20 text-center text-green-400">
          TOOLS & TECHNOLOGIES
        </h2>

        <div className="flex flex-wrap justify-center gap-6">

          {[
            "VS Code",
            "Git",
            "GitHub",
            "Postman",
            "Jira",
            "MySQL",
            "MongoDB",
            "Figma",
            "Vercel",
          ].map((tool, i) => (
            <span
              key={i}
              className="px-6 py-4 rounded-full bg-white/10 border border-white/10 text-gray-200 backdrop-blur-xl"
            >
              {tool}
            </span>
          ))}

        </div>

      </section>

      {/* CONTACT */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-32">

        <h2 className="text-6xl font-black mb-20 text-center text-green-400">
          CONTACT
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="p-8 bg-black/30 border border-white/10 rounded-2xl backdrop-blur-xl">
            <p className="text-gray-500">EMAIL</p>
            <a className="text-cyan-400 text-xl" href="mailto:jeewanthaheshan1122@gmail.com">
              jeewanthaheshan1122@gmail.com
            </a>
          </div>

          <div className="p-8 bg-black/30 border border-white/10 rounded-2xl backdrop-blur-xl">
            <p className="text-gray-500">GITHUB</p>
            <a className="text-green-400 text-xl" href="https://github.com/Heshan1122" target="_blank">
              github.com/Heshan1122
            </a>
          </div>

        </div>

      </section>

    </div>
  );
}