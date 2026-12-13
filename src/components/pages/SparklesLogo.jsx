import React from "react";
import { SparklesCore } from "@/components/ui/sparkles";

function App() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-black">
      <div className="mx-auto mt-32 w-screen max-w-2xl">
        <div className="text-center text-3xl text-white">
          <span className="text-[#c8b4a0]">Trusted by experts.</span>
          <br />
          <span> Used by the leaders.</span>
        </div>

        <div className="mt-12 grid grid-cols-3 items-center gap-8 text-white">

  <img src="/telesom.png" className="w-full object-contain brightness-0 invert" />

  <img src="/dahabshiil.png" className="w-full object-contain brightness-0 invert" />

  <img src="/edna-adan.png" className="w-full object-contain brightness-0 invert" />

  

</div>



      </div>

      {/* Sparkles Background */}
      <div className="relative -mt-32 h-96 w-screen overflow-hidden [mask-image:radial-gradient(50%_50%,white,transparent)] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,#6b5545,transparent_90%)] before:opacity-40 after:absolute after:top-1/2 after:-left-1/2 after:aspect-[1/0.7] after:w-[200%] after:rounded-[100%] after:border-t after:border-[#6b5545] after:bg-zinc-900">
        
        <SparklesCore
          id="tsparticles"
          background="transparent"
          particleDensity={300}
          className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
        />

      </div>
    </div>
  );
}

export default App;
