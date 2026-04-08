import React from "react";
import NavHeader from "@/components/blocks/nav-header";
import { AuroraBackground } from "@/components/ui/aurora-background";
import AuthSwitch from "@/components/ui/auth-switch";

export function Login() {
  return (
    <AuroraBackground showRadialGradient={true} className="h-screen overflow-hidden">
      <div className="z-50 relative w-full pt-8 px-4 flex flex-col items-center">
        <NavHeader />
        <div className="mt-20 w-full flex justify-center">
          <AuthSwitch />
        </div>
      </div>
    </AuroraBackground>
  );
}

export default Login;
