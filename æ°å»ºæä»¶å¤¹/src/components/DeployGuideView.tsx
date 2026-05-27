import { useState } from 'react';
import { Terminal as TerminalIcon, Copy, Check, Server, Database, Globe, Sliders } from 'lucide-react';

interface DeployGuideViewProps {
  customApiUrl: string;
  setCustomApiUrl: (url: string) => void;
  onAddLog: (method: 'GET' | 'POST' | 'PUT' | 'DELETE', endpoint: string, status: number, payload?: any, response?: any) => void;
}

export default function DeployGuideView({ customApiUrl, setCustomApiUrl, onAddLog }: DeployGuideViewProps) {
  const [activeTab, setActiveTab] = useState<'bootstrap' | 'deploy' | 'sync'>('bootstrap');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [testResult, setTestResult] = useState<{ status: 'idle' | 'success' | 'failed', message: string }>({ status: 'idle', message: '' });

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleTestConnection = async () => {
    if (!customApiUrl) {
      setTestResult({ status: 'failed', message: 'Please specify a Medusa REST API base URL.' });
      return;
    }

    setIsTestingConnection(true);
    setTestResult({ status: 'idle', message: '' });

    // Format url to check health endpoint
    const cleanUrl = customApiUrl.replace(/\/$/, "");
    const healthUrl = `${cleanUrl}/store/products`;

    onAddLog('GET', '/store/products (Live Server Connection)', 0, null, { action: 'Attempting connection check' });

    try {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), 6000);

      const response = await fetch(healthUrl, { 
        method: 'GET',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' }
      });
      clearTimeout(id);

      if (response.ok) {
        const body = await response.json();
        setTestResult({
          status: 'success',
          message: `Successfully reached server! Status ${response.status}. Decoded product results counts: ${body.products?.length || '0'}`
        });
        onAddLog('GET', '/store/products', response.status, null, body);
      } else {
        setTestResult({
          status: 'failed',
          message: `Connected but received error code ${response.status}. Ensure core storefront CORS accepts this Origin.`
        });
        onAddLog('GET', '/store/products', response.status, null, { error: 'CORS or Status mismatch' });
      }
    } catch (err: any) {
      setTestResult({
        status: 'failed',
        message: `Connection failed: ${err.message || 'Check browser network rules or CORS security context.'}`
      });
      onAddLog('GET', '/store/products', 502, null, { error: err.toString() });
    } finally {
      setIsTestingConnection(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Intro Header */}
      <div className="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-neutral-100 text-neutral-800 rounded-lg">
            <Server className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-neutral-900 tracking-tight">Deploying and Connecting a MedusaJS Backend</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Medusa consists of a headless server, a Postgres database for transaction storage, and a Redis cache for events. Follow this live guide to deploy your real Medusa backend on services like Railway or Render, then wire it right into this administration panel.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-neutral-200">
        <button
          onClick={() => setActiveTab('bootstrap')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-[2px] transition-colors flex items-center gap-2 ${
            activeTab === 'bootstrap'
              ? 'border-neutral-950 text-neutral-950 font-extrabold'
              : 'border-transparent text-neutral-600 hover:text-neutral-900'
          }`}
          id="tab-bootstrap"
        >
          <TerminalIcon className="h-4 w-4" />
          1. Step-by-Step Initializer
        </button>
        <button
          onClick={() => setActiveTab('deploy')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-[2px] transition-colors flex items-center gap-2 ${
            activeTab === 'deploy'
              ? 'border-neutral-950 text-neutral-950 font-extrabold'
              : 'border-transparent text-neutral-600 hover:text-neutral-900'
          }`}
          id="tab-deploy"
        >
          <Database className="h-4 w-4" />
          2. Server Deployment Rules
        </button>
        <button
          onClick={() => setActiveTab('sync')}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-[2px] transition-colors flex items-center gap-2 ${
            activeTab === 'sync'
              ? 'border-neutral-950 text-neutral-950 font-extrabold'
              : 'border-transparent text-neutral-600 hover:text-neutral-900'
          }`}
          id="tab-sync"
        >
          <Globe className="h-4 w-4" />
          3. Live API Router Config
        </button>
      </div>

      {/* Tab Panels */}
      {activeTab === 'bootstrap' && (
        <div className="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-neutral-900 tracking-tight">Creating a Local Medusa App</h3>
          <p className="text-sm text-neutral-600">
            Medusa features an intuitive monorepo bootloader using Node.js. Run this command on your local terminal to create a database schema, compile types, and bootstrap default products:
          </p>

          <div className="bg-neutral-900 text-neutral-200 rounded-lg p-4 font-mono text-sm relative group">
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => handleCopy('npx create-medusa-app@latest', 'cmd1')}
                className="p-1 px-2 bg-neutral-800 hover:bg-neutral-700 rounded text-xs flex items-center gap-1.5 transition-colors"
                id="copy-cmd-1"
              >
                {copiedText === 'cmd1' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                <span>{copiedText === 'cmd1' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <span className="text-neutral-500">$</span> npx create-medusa-app@latest
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-neutral-800 text-sm">Key configuration fields to know:</h4>
            <div className="space-y-3">
              <div className="p-3.5 bg-neutral-50 rounded-lg border border-neutral-100 flex items-start gap-3">
                <span className="h-5 w-5 rounded-full bg-neutral-100 text-neutral-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">1</span>
                <div>
                  <p className="font-medium text-neutral-900 text-sm">Main Database Connection (`DATABASE_URL`)</p>
                  <p className="text-xs text-neutral-500 mt-1">Specify a Postgres URI (`postgresql://username:password@host/db`). Medusa uses migrations of type-orm to automatically build database schemas.</p>
                </div>
              </div>
              <div className="p-3.5 bg-neutral-50 rounded-lg border border-neutral-100 flex items-start gap-3">
                <span className="h-5 w-5 rounded-full bg-neutral-100 text-neutral-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">2</span>
                <div>
                  <p className="font-medium text-neutral-900 text-sm">CORS Configuration (`STORE_CORS` / `ADMIN_CORS`)</p>
                  <p className="text-xs text-neutral-500 mt-1">Crucial! Update these inside `medusa-config.js` to whitelist your storefront development URL, avoiding CORS blocking errors.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'deploy' && (
        <div className="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-neutral-900 tracking-tight flex items-center gap-2">
            Deploying Medusa Server to Cloud Hostings
          </h3>
          <p className="text-sm text-neutral-600">
            For hassle-free deployment, compile your codebase with a compatible `production` setup. Add the following environment properties to your cloud orchestration platform (Railway / Render / Heroku):
          </p>

          <div className="border border-neutral-200 rounded-lg divide-y divide-neutral-200">
            <div className="p-4 grid grid-cols-3 gap-4 bg-neutral-50 font-medium text-neutral-700 text-sm">
              <div>Environment Key</div>
              <div className="col-span-2">Required Value Description</div>
            </div>
            <div className="p-4 grid grid-cols-3 gap-4 text-sm">
              <div className="font-mono text-black font-semibold select-all">NODE_ENV</div>
              <div className="col-span-2 text-neutral-600">Set to <code className="bg-neutral-100 px-1 py-0.5 rounded text-neutral-800">production</code>. This triggers optimized bundle serving.</div>
            </div>
            <div className="p-4 grid grid-cols-3 gap-4 text-sm">
              <div className="font-mono text-black font-semibold select-all">JWT_SECRET</div>
              <div className="col-span-2 text-neutral-600">Any highly secure hash password. Decodes Admin auth tokens safely.</div>
            </div>
            <div className="p-4 grid grid-cols-3 gap-4 text-sm">
              <div className="font-mono text-black font-semibold select-all">COOKIE_SECRET</div>
              <div className="col-span-2 text-neutral-600">High-entropy cryptographic string used to sign session cookiestops.</div>
            </div>
            <div className="p-4 grid grid-cols-3 gap-4 text-sm">
              <div className="font-mono text-black font-semibold select-all">DATABASE_URL</div>
              <div className="col-span-2 text-neutral-600">PostgreSQL container socket string or external connection string with TLS activated.</div>
            </div>
            <div className="p-4 grid grid-cols-3 gap-4 text-sm">
              <div className="font-mono text-black font-semibold select-all">STORE_CORS</div>
              <div className="col-span-2 text-neutral-600">Set to your client domain URL (for example: <code className="bg-neutral-100 px-1 py-0.5 rounded text-neutral-800 select-all">{window.location.origin}</code>)</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sync' && (
        <div className="bg-white border border-neutral-200/80 rounded-xl p-6 shadow-sm space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-neutral-900 tracking-tight">Linking Storefront to Live Backend</h3>
            <p className="text-sm text-neutral-600">
              When you specify a live backend base URL here, this workbench will dynamically redirect and query your active server. If blank, it gracefully defaults to high-fidelity local state simulation.
            </p>
          </div>

          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 space-y-4">
            <div className="space-y-1.5 flex flex-col">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">Live Medusa REST API Base Endpoint</label>
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="e.g. https://medusa-production-app.up.railway.app"
                  value={customApiUrl}
                  onChange={(e) => setCustomApiUrl(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 text-neutral-800"
                />
                <button
                  type="button"
                  disabled={isTestingConnection}
                  onClick={handleTestConnection}
                  className="px-4 py-2 bg-black text-white hover:bg-neutral-800 disabled:opacity-50 text-sm font-semibold rounded-lg shadow-sm cursor-pointer transition-colors"
                >
                  {isTestingConnection ? 'Testing...' : 'Test Connection'}
                </button>
              </div>
              <p className="text-[11px] text-neutral-500">
                Tip: If testing fails, make sure your deployed server runs and has set `STORE_CORS={window.location.origin}` to permit secure Cross-Origin query validations.
              </p>
            </div>

            {testResult.status !== 'idle' && (
              <div className={`p-3 rounded-lg border text-sm flex gap-2 ${
                testResult.status === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-amber-50 border-amber-100 text-amber-800'
              }`}>
                <span className="font-bold">{testResult.status === 'success' ? 'Success: ' : 'Error: '}</span>
                <span>{testResult.message}</span>
              </div>
            )}
          </div>

          <div className="pt-2">
            <h4 className="font-semibold text-neutral-800 text-sm mb-2 font-mono">React Fetch Adapter Integration Sample:</h4>
            <pre className="p-4 bg-neutral-900 text-neutral-200 rounded-lg font-mono text-[11px] overflow-x-auto leading-relaxed">
{`import Medusa from "@medusajs/medusa-js";

// Initialize Medusa REST SDK with the base URL configured above
const medusa = new Medusa({ 
  baseUrl: "${customApiUrl || 'YOUR_DEPLOYED_MEDUSA_SERVER_URL'}", 
  maxRetries: 3 
});

// Fetching catalog inventory dynamically
export const loadProducts = async () => {
  const { products } = await medusa.products.list();
  return products;
};`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
