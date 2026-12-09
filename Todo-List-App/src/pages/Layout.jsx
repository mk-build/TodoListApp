import { Outlet } from 'react-router'

export default function Layout() {

    return (
        <div className='layout'>
                <header>
                    <h1>To-Do List</h1>
                </header>
                <Outlet />
                <footer>
                    <p>Created by Mike Collins</p>
                </footer>
        </div>
    )
}