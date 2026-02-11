import React from 'react';
import Sidebar from '../../ui/sidebar/LeftSidebar'

const HomeWrapper = ({ children }: any) => {
    return (
        <>
            <div className="flex h-screen bg-slate-50">

                <Sidebar />
                <main className="flex-1 overflow-auto">


                    {children}
                </main>
            </div>
        </>
    )
}

export default HomeWrapper