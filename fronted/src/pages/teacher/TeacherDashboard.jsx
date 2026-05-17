import Sidebar from "../../components/layout/Sidebar";

export default function TeacherDashboard() {
  return (
    <div className="flex bg-slate-950 min-h-screen text-white">

      <Sidebar />

      <div className="flex-1 p-6">

        <h1 className="text-4xl font-bold mb-6">
          Teacher Dashboard
        </h1>

        {/* CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h2>Total Students</h2>
            <p className="text-4xl mt-2 text-cyan-400">320</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h2>Present</h2>
            <p className="text-4xl mt-2 text-green-400">287</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h2>Absent</h2>
            <p className="text-4xl mt-2 text-red-400">33</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl">
            <h2>Low Attendance</h2>
            <p className="text-4xl mt-2 text-orange-400">12</p>
          </div>

        </div>

      </div>
    </div>
  );
}