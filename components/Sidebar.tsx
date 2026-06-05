export default function Sidebar(){
    return(
    <nav className=" border-b lg:border-b-0 lg:border-r border-zinc-800 p-4">
        <h2 className="text-xl font-bold">LearnHub</h2>
        <ul className="mt-8 flex gap-6 lg:block lg:space-y-4">
            <li>Dashboard</li>
            <li>Courses</li>
            <li>Analytics</li>
            <li>Settings</li>
        </ul>
    </nav>);
}