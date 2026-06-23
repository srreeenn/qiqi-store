export default function Loading() {
    return (
      <div className="max-w-4xl mx-auto p-8 animate-pulse">
        <div className="h-10 w-3/4 bg-neutral-200 rounded mb-4"></div>
        <div className="h-6 w-1/4 bg-neutral-200 rounded mb-6"></div>
        <div className="h-32 w-full bg-neutral-100 rounded"></div>
      </div>
    );
  }