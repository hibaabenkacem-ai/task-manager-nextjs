export default function Features() {
  return (
    <section className="grid gap-6 px-8 py-20 md:grid-cols-3">
      <div className="rounded-xl border p-6 shadow-sm">
        <h2 className="mb-3 text-xl font-bold">
          Create Tasks
        </h2>

        <p className="text-gray-600">
          Easily create your daily tasks.
        </p>
      </div>

      <div className="rounded-xl border p-6 shadow-sm">
        <h2 className="mb-3 text-xl font-bold">
          Track Progress
        </h2>

        <p className="text-gray-600">
          Follow your progress anytime.
        </p>
      </div>

      <div className="rounded-xl border p-6 shadow-sm">
        <h2 className="mb-3 text-xl font-bold">
          Stay Organized
        </h2>

        <p className="text-gray-600">
          Keep all your work organized.
        </p>
      </div>
    </section>
  );
}