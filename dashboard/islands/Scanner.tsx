import { useState } from "preact/hooks";

interface Vulnerability {
  type: string;
  line: number;
  confidence: string;
  context: string;
}

interface ScanResult {
  filename: string;
  vulnerabilities: Vulnerability[];
  status: string;
}

export default function Scanner() {
  const [files, setFiles] = useState<FileList | null>(null);
  const [results, setResults] = useState<ScanResult[]>([]);
  const [scanning, setScanning] = useState(false);

  const handleScan = async () => {
    if (!files) return;
    setScanning(true);
    
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }

    try {
      const response = await fetch("http://localhost:8000/scan", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setResults(data.results);
    } catch (err) {
      console.error("Scan failed:", err);
    } finally {
      setScanning(false);
    }
  };

  return (
    <div class="w-full max-w-4xl bg-gray-900 border border-gray-800 rounded-lg p-6 shadow-2xl">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-2xl font-bold text-green-400 tracking-tighter">VULNSIGHT // SCANNER</h2>
          <p class="text-gray-500 text-sm font-mono mt-1">v1.0.0_ALPHA // ENGINE_READY</p>
        </div>
        <div class="flex space-x-2">
          <div class="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          <div class="h-2 w-2 rounded-full bg-gray-700"></div>
          <div class="h-2 w-2 rounded-full bg-gray-700"></div>
        </div>
      </div>

      <div class="space-y-6">
        <div class="border-2 border-dashed border-gray-800 rounded-xl p-10 flex flex-col items-center justify-center transition-colors hover:border-green-900 group">
          <input
            type="file"
            multiple
            class="hidden"
            id="file-input"
            onChange={(e) => setFiles((e.target as HTMLInputElement).files)}
          />
          <label
            for="file-input"
            class="cursor-pointer flex flex-col items-center"
          >
            <div class="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mb-4 group-hover:bg-green-900/30 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400 group-hover:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <span class="text-gray-300 font-medium">Drop code files here or <span class="text-green-500 underline">browse</span></span>
            <span class="text-gray-600 text-xs mt-2 font-mono">SUPPORTED: .JAVA, .GO</span>
          </label>
          
          {files && files.length > 0 && (
            <div class="mt-4 flex flex-wrap gap-2">
              {Array.from(files).map((f: File) => (
                <span class="bg-gray-800 text-gray-400 px-3 py-1 rounded text-xs border border-gray-700">{f.name}</span>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleScan}
          disabled={scanning || !files}
          class={`w-full py-4 rounded-lg font-bold tracking-widest transition-all ${
            scanning || !files 
              ? "bg-gray-800 text-gray-600 cursor-not-allowed" 
              : "bg-green-600 text-black hover:bg-green-400 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
          }`}
        >
          {scanning ? "ANALYZING_CORE..." : "INITIATE_SECURITY_SCAN"}
        </button>

        {results.length > 0 && (
          <div class="mt-10 space-y-4">
            <h3 class="text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-800 pb-2">Analysis Results</h3>
            {results.map((res: ScanResult) => (
              <div key={res.filename} class="bg-black/40 border border-gray-800 rounded-lg p-4">
                <div class="flex items-center justify-between mb-3">
                  <span class="text-green-500 font-mono text-sm">{res.filename}</span>
                  <span class="bg-gray-800 text-gray-400 text-[10px] px-2 py-0.5 rounded font-mono uppercase">{res.status}</span>
                </div>
                
                {res.vulnerabilities.length === 0 ? (
                  <p class="text-gray-600 text-sm italic">No critical vulnerabilities detected in this unit.</p>
                ) : (
                  <div class="space-y-3">
                    {res.vulnerabilities.map((v: Vulnerability, i: number) => (
                      <div key={i} class="border-l-2 border-red-600 pl-4 py-1">
                        <div class="flex items-center space-x-2">
                          <span class="text-red-500 font-bold text-xs uppercase tracking-tighter">{v.type}</span>
                          <span class="bg-red-950 text-red-500 text-[9px] px-1.5 py-0.5 rounded-full font-bold">CONFIDENCE: {v.confidence}</span>
                        </div>
                        <p class="text-gray-300 text-sm mt-1">{v.context}</p>
                        <div class="text-[10px] text-gray-600 mt-1 font-mono">LINE: {v.line}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
