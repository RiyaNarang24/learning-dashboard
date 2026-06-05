export default function Loading(){
    return(
        <main className="min-h-screen bg-zinc-950 p-6">
            <div className="animate-pulse space-y-6">
                <div className="h-32 rounded-3xl bg-zinc-800"> </div>
                <div className="grid gap-4 md:grid-cols-2"> 
                <div className="h-40 rounded-3xl bg-zinc-800"> </div>
                <div className="h-40 rounded-3xl bg-zinc-800"> </div>
                <div className="h-40 rounded-3xl bg-zinc-800"> </div>
                <div className="h-40 rounded-3xl bg-zinc-800"> </div>
                </div>
            </div>
            </main>
    );
}