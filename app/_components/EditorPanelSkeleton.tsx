function EditorPanelSkeleton() {
  return (
    <div className="relative bg-[#12121a] rounded-xl border border-white/[0.05] p-6 h-[692px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gray-700/50 animate-pulse" />
          <div className="flex flex-col gap-1">
            <div className="w-24 h-4 rounded-md bg-gray-700/50 animate-pulse" />
            <div className="w-16 h-3 rounded-md bg-gray-700/50 animate-pulse" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-32 h-8 rounded-lg bg-gray-700/50 animate-pulse" />
          <div className="w-8 h-8 rounded-lg bg-gray-700/50 animate-pulse" />
          <div className="w-24 h-8 rounded-lg bg-gray-700/50 animate-pulse" />
        </div>
      </div>
      <div className="flex-1 rounded-xl bg-[#1e1e2e]/50 animate-pulse" />
    </div>
  );
}

export default EditorPanelSkeleton;
