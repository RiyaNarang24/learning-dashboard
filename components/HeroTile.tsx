export default function HeroTile(){
    return(
        <section className="rounded-3xl border border-zinc-800 p-8 bg-gradient-to-r from-emerald-950 to-zinc-800">
  <h1 className="text-3xl md:text-4xl font-bold">
    Welcome back, Riya 👋
  </h1>

  <p className="mt-3 text-zinc-400">
    🔥 14 Day Learning Streak
  </p>

  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:gap-8">
    <div>
      <p className="text-2xl font-bold">4</p>
      <p className="text-zinc-400">Active Courses</p>
    </div>

    <div>
      <p className="text-2xl font-bold">63%</p>
      <p className="text-zinc-400">Avg Progress</p>
    </div>
  </div>
</section>
    );
}