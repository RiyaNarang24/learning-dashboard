export default function ActivityTile(){
    return(
        <section className="rounded-3xl border border-zinc-800 p-6">
            <h2 className="text-xl font-semibold">Weekly Activity</h2>
            <div className="mt-6 grid grid-cols-7 gap-2">
  {[2,4,1,3,5,2,4,
    1,3,4,2,5,3,1,
    4,2,5,3,2,4,1,
    3,5,2,4,1,3,5].map(
      (level,index)=>(
        <div
          key={index}
          className={`rounded ${
            level===1
              ? "bg-zinc-800"
              : level===2
              ? "bg-zinc-700"
              : level===3
              ? "bg-zinc-600"
              : level===4
              ? "bg-zinc-500"
              : "bg-emerald-500"
          } h-4 w-4`}
        />
      )
    )}
</div>
        </section>
    );
}