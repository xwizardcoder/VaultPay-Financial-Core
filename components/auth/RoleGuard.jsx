"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RoleGuard({
  allowedRole,
  children,
}) {
  const {
    role,
    loading,
  } = useAuth();

  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!role) {
      router.replace("/login");
      return;
    }

    if (role !== allowedRole) {
      router.replace("/403");
      return;
    }
  }, [
    role,
    loading,
    allowedRole,
    router,
  ]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (role !== allowedRole) {
    return null;
  }

  return children;
}