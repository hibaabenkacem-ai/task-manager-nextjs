export default function Hero() {
  return (
    <section className="px-8 py-24 text-center">
      <h1 className="text-5xl font-bold">
        Manage Your Tasks Smarter
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-gray-600">
        Organize your work, manage your projects and stay productive with TaskFlow.
      </p>

      <div className="mt-10 flex justify-center gap-4">
        <button className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
          Get Started
        </button>

        <button className="rounded-lg border px-6 py-3 hover:bg-gray-100">
          Learn More
        </button>
      </div>
    </section>
  );
}