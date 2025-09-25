export default function Home() {
  return (
    <section className="flex items-center justify-center min-h-[80vh] p-6">
      <div className="grid md:grid-cols-2 gap-10 items-center max-w-5xl">
        {/* Left Side Image */}
        <div className="flex justify-center">
          <img
            src="/profile.jpg"
            alt="Khadija Asif"
            className="w-72 h-72 object-cover rounded-full shadow-xl border-4 border-indigo-100"
          />
        </div>

        {/* Right Side Content */}
        <div className="text-center md:text-left">
          <h1 className="text-5xl font-extrabold text-indigo-700 mb-4">
           khadija Asif 🧕
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            Hello! 👋 I’m <span className="font-semibold">Khadija Asif</span>, a
            passionate learner and who loves building modern web
            applications with <strong>Next.js</strong> and{" "}
            <strong>TailwindCSS</strong>.  
            <br />
            I enjoy creating beautiful, responsive, and user-friendly websites
            that make an impact.
          </p>
        </div>
      </div>
    </section>
  );
}
