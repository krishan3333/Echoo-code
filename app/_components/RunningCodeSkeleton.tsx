const SKELETON_WIDTHS = ["70%", "85%", "60%", "75%", "50%"];

function RunningCodeSkeleton() {
  return (
    <div className="flex flex-col gap-3 p-4">
      {SKELETON_WIDTHS.map((width, i) => (
        <div
          key={i}
          className="h-4 rounded-full bg-gray-700/50 animate-pulse"
          style={{ width }}
        />
      ))}
    </div>
  );
}

export default RunningCodeSkeleton;
