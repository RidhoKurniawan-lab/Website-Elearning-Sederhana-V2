import Sidebar from "@/Components/Admin/Sidebar";
import Topbar from "@/Components/Admin/Topbar";
import { usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";
import { showToast } from "@/Utils/swal";
import useFlashMessages from "../Hooks/useFlashMessage";

export default function AuthenticatedLayout({ children }) {

    const { auth } = usePage().props;

    useFlashMessages()

    // event animation sidebar
    const [isOpen, setIsOpen] = useState(true);
    const toggleSidebar = () => setIsOpen(!isOpen);


    return (
        <div className="flex h-screen overflow-hidden">

            {/* sidebar */}
            <Sidebar
                isOpen={isOpen}
                toggleOverlay={() => setIsOpen(!isOpen)}
            ></Sidebar>

            <Topbar
                user={auth?.user?.name}
                toggleSidebar={() => setIsOpen(!isOpen)}
            >
                <main className="p-4 md:p-6 lg:p-8">
                    {children}
                </main>

            </Topbar>

        </div>
        // </div>
    );
}
