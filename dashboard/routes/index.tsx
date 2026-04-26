import Scanner from "../islands/Scanner.tsx";

export default function Home() {
  return (
    <div class="min-h-screen bg-black text-white font-sans selection:bg-green-500/30">
      {/* Navigation */}
      <nav class="border-b border-gray-900 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-black/50 sticky top-0 z-50">
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 bg-green-500 rounded-sm rotate-45 flex items-center justify-center">
            <span class="text-black font-black -rotate-45 text-lg">V</span>
          </div>
          <span class="text-xl font-black tracking-tighter uppercase">VulnSight</span>
        </div>
        <div class="hidden md:flex space-x-8 text-xs font-bold tracking-widest text-gray-500 uppercase">
          <a href="#" class="text-green-500 hover:text-green-400 transition-colors">Analyzer</a>
          <a href="#" class="hover:text-white transition-colors">Datasets</a>
          <a href="#" class="hover:text-white transition-colors">Documentation</a>
          <a href="#" class="hover:text-white transition-colors">Terminal</a>
        </div>
        <button type="button" class="bg-gray-900 border border-gray-800 px-4 py-2 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
          Connect_Node
        </button>
      </nav>

      {/* Hero Section */}
      <main class="relative pt-20 pb-32 px-6">
        {/* Background Grids/Effects */}
        <div class="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div class="absolute top-0 left-1/4 w-[500px] h-[500px] bg-green-500/5 blur-[120px] rounded-full"></div>
          <div class="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-red-500/5 blur-[100px] rounded-full"></div>
          <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        </div>

        <div class="max-w-screen-xl mx-auto relative z-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Content */}
            <div class="lg:col-span-5 space-y-8 pt-10">
              <div class="inline-flex items-center space-x-2 bg-green-950/30 border border-green-900/50 px-3 py-1 rounded-full">
                <span class="relative flex h-2 w-2">
                  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span class="text-[10px] font-bold text-green-500 uppercase tracking-widest">System_Active // 2026_Audit_Engine</span>
              </div>
              
              <h1 class="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85]">
                AI NATIVE <br />
                <span class="text-green-500">SECURITY</span> <br />
                AUDIT.
              </h1>
              
              <p class="text-gray-400 text-lg max-w-md leading-relaxed">
                Next-generation vulnerability scanning powered by Graph Neural Networks. 
                Detect exploitable paths in <span class="text-white font-bold">Java</span> and <span class="text-white font-bold">Go</span> before they reach production.
              </p>

              <div class="flex items-center space-x-6 pt-4">
                <div class="flex flex-col">
                  <span class="text-2xl font-bold">99.8%</span>
                  <span class="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Accuracy</span>
                </div>
                <div class="w-px h-10 bg-gray-900"></div>
                <div class="flex flex-col">
                  <span class="text-2xl font-bold">150ms</span>
                  <span class="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Latency</span>
                </div>
                <div class="w-px h-10 bg-gray-900"></div>
                <div class="flex flex-col">
                  <span class="text-2xl font-bold">CVE-2026</span>
                  <span class="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Ready</span>
                </div>
              </div>
            </div>

            {/* Right Content - The Scanner */}
            <div class="lg:col-span-7 flex justify-center">
              <Scanner />
            </div>

          </div>
        </div>
      </main>

      {/* Footer / Footer Fragments */}
      <footer class="border-t border-gray-900 px-6 py-10 bg-black/80 backdrop-blur-xl relative z-10">
        <div class="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div class="flex items-center space-x-4 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-crosshair">
            <span class="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Powered by</span>
            <span class="text-white font-bold">Deno_Fresh</span>
            <span class="text-white font-bold">FastAPI</span>
            <span class="text-white font-bold">Tree_Sitter</span>
          </div>
          <div class="text-[10px] font-mono text-gray-600 uppercase tracking-[0.2em]">
            © 2026 VULNSIGHT ARCHITECTURE // ALL_RIGHTS_RESERVED
          </div>
        </div>
      </footer>
    </div>
  );
}
