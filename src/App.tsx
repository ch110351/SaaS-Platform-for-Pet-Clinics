import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { crmData, crmPages } from "./data/crmData";
import { CrmPageRenderer, useGlobalSearch } from "./pages/CrmPages";
import type { CrmPageKey } from "./types";

export default function App() {
  const [activePage, setActivePage] = useState<CrmPageKey>("dashboard");
  const [searchValue, setSearchValue] = useState("");
  const [toastMessage, setToastMessage] = useState("Demo workspace ready.");

  const page = crmPages.find((entry) => entry.key === activePage) ?? crmPages[0];
  const searchResults = useGlobalSearch(crmData, searchValue);

  function handleNavigate(pageKey: CrmPageKey) {
    setActivePage(pageKey);
  }

  function handleToast(message: string) {
    setToastMessage(message);
  }

  function handleQuickAction(label: string) {
    setToastMessage(`${label} triggered in mock mode.`);
  }

  return (
    <div className="min-h-screen bg-transparent text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1720px] overflow-hidden xl:px-6 xl:py-6">
        <div className="flex min-h-screen w-full flex-col overflow-hidden rounded-none border border-white/40 bg-white/25 shadow-[0_40px_120px_rgba(15,23,42,0.12)] backdrop-blur-xl xl:min-h-[calc(100vh-3rem)] xl:flex-row xl:rounded-[36px]">
          <Sidebar items={crmPages} activeKey={page.key} notifications={crmData.notifications} onSelect={handleNavigate} />

          <main className="min-w-0 flex-1">
            <TopBar
              page={page}
              quickActions={crmData.quickActions}
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              onQuickAction={handleQuickAction}
            />

            {searchResults.length ? (
              <div className="border-b border-white/60 bg-cyan-50/80 px-6 py-3">
                <div className="flex flex-wrap gap-3">
                  {searchResults.map((result) => (
                    <button
                      key={result.id}
                      type="button"
                      onClick={() => handleNavigate(result.page)}
                      className="rounded-full border border-cyan-200 bg-white px-3 py-2 text-sm font-medium text-cyan-900"
                    >
                      {result.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="space-y-6 px-4 py-4 md:px-6 md:py-6">
              <div className="rounded-[26px] border border-cyan-100 bg-cyan-50/80 px-5 py-4 text-sm text-cyan-900 shadow-sm shadow-cyan-100/60">
                {toastMessage}
              </div>

              <CrmPageRenderer
                page={page}
                data={crmData}
                searchValue={searchValue}
                onNavigate={handleNavigate}
                onToast={handleToast}
              />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
