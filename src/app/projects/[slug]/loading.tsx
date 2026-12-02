export default function ProjectDetailLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-[#07070A] text-[#F4F4F8]">
      <div className="h-16 border-b border-white/10 bg-[#07070A]/80" />
      <main className="mx-auto w-full max-w-4xl flex-1 space-y-8 px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="h-9 w-36 animate-pulse rounded-xl bg-[#0E0E14]" />
        <div className="space-y-4 border-b border-white/10 pb-10">
          <div className="h-6 w-40 animate-pulse rounded-full bg-[#0E0E14]" />
          <div className="h-12 w-3/4 animate-pulse rounded-xl bg-[#0E0E14]" />
          <div className="h-5 w-full animate-pulse rounded-lg bg-[#0E0E14]" />
        </div>
        <div className="h-44 w-full animate-pulse rounded-2xl border border-white/10 bg-[#0E0E14]" />
        <div className="h-44 w-full animate-pulse rounded-2xl border border-white/10 bg-[#0E0E14]" />
      </main>
    </div>
  );
}
