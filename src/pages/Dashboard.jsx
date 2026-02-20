import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Overview from "./dashboard/Overview";
import Upload from "./dashboard/Upload";
import Reports from "./dashboard/Reports";
import Profile from "./dashboard/Profile";
import Records from "./dashboard/Records";
export default function Dashboard() {
  const [page, setPage] = useState("overview");

  return (
    <div className="dashboard-root">
      <Sidebar page={page} setPage={setPage} />
      <main className="dashboard-main">
        {page === "overview" && <Overview setPage={setPage} />}
        {page === "upload"   && <Upload />}
        {page === "records"  && <Records />}
        {page === "reports"  && <Reports />}
        {page === "profile"  && <Profile />}
      </main>
    </div>
  );
}