import StudentMarks from "./Student/StudentMarks";
import StudentPresonalDetials from "./Student/StudentPresonalDetails";

function Student() {
  const fee = 5000;
  const months = 3;
  const state = true;

  return (
    <section className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-2xl font-bold text-gray-800">
          Student Dashboard
        </h1>

        <div className="grid gap-5 md:grid-cols-2">
          <StudentPresonalDetials />
          <StudentMarks />

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:col-span-2">
            <h2 className="mb-5 text-lg font-semibold text-gray-800">
              Student Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium text-gray-800">Student Name</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Course</p>
                <p className="font-medium text-gray-800">Web Development</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Institute</p>
                <p className="font-medium text-gray-800">RST</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Fee</p>
                <p className="text-xl font-bold text-blue-600">
                  ₹{fee * months}
                </p>
              </div>
              <button
                disabled={state}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                Show Result
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-5 text-lg font-semibold text-gray-800">
          Card Details
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
              alt="Running Shoes"
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">Running Shoes</h3>
              <p className="mt-2 text-sm text-gray-500">Lightweight and comfortable shoes for daily use.</p>
              <p className="mt-4 text-lg font-bold text-blue-600">₹2,499</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
              alt="Smart Watch"
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">Smart Watch </h3>
              <p className="mt-2 text-sm text-gray-500"> A modern watch with fitness and notification features.</p>
              <p className="mt-4 text-lg font-bold text-blue-600">₹3,999</p>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <img
              src="https://images.woodenstreet.de/image/cache/data/arm-chairs/siegler-sheesham-wood-cane-arm-chair/honey-finish/updated/product/honry-750x650.jpg"
              alt="Wooden Chair"
              className="h-48 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">Wooden Chair </h3>
              <p className="mt-2 text-sm text-gray-500"> A simple chair designed for home or office use.</p>
              <p className="mt-4 text-lg font-bold text-blue-600">₹1,799</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Student;