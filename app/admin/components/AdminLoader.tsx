"use client";

import dynamic from "next/dynamic";

const AdminShell = dynamic(() => import("./AdminShell"), { ssr: false });
AdminShell.displayName = "AdminShell";

export default function AdminLoader() {
  return <AdminShell />;
}

AdminLoader.displayName = "AdminLoader";
