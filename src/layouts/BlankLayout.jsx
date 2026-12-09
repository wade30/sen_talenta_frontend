import React from 'react';
import { Outlet } from 'react-router-dom';

export default function BlankLayout() {
    return (
        <div className="w-full min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950 transition-colors duration-300">
            <Outlet />
        </div>
    );
}