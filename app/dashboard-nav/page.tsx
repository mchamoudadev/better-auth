"use client"
import Link from "next/link"

const DashboardNav = () => {
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-center mb-8">Dashboard Comparison</h1>
                
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Client Dashboard Card */}
                    <div className="bg-white p-6 rounded-lg shadow-lg border">
                        <h2 className="text-2xl font-bold mb-4 text-blue-600">Client Dashboard</h2>
                        <p className="text-gray-600 mb-4">
                            Uses React hooks and client-side authentication. Features real-time updates, 
                            loading states, and interactive elements.
                        </p>
                        
                        <div className="mb-4">
                            <h3 className="font-semibold mb-2">Features:</h3>
                            <ul className="list-disc list-inside text-sm text-gray-600">
                                <li>useSession hook for real-time auth state</li>
                                <li>Loading and error states</li>
                                <li>Interactive buttons (refresh, sign out)</li>
                                <li>Immediate user feedback</li>
                            </ul>
                        </div>
                        
                        <Link 
                            href="/dashboard"
                            className="inline-block w-full text-center bg-rose-500 text-white py-2 px-4 rounded hover:bg-rose-600 transition-colors"
                        >
                            View Client Dashboard
                        </Link>
                    </div>

                    {/* Server Dashboard Card */}
                    <div className="bg-white p-6 rounded-lg shadow-lg border">
                        <h2 className="text-2xl font-bold mb-4 text-green-600">Server Dashboard</h2>
                        <p className="text-gray-600 mb-4">
                            Fetches user data on the server. Faster initial load, SEO-friendly, 
                            and automatically redirects unauthenticated users.
                        </p>
                        
                        <div className="mb-4">
                            <h3 className="font-semibold mb-2">Features:</h3>
                            <ul className="list-disc list-inside text-sm text-gray-600">
                                <li>Server-side data fetching</li>
                                <li>SEO optimized</li>
                                <li>Automatic redirects</li>
                                <li>No loading states needed</li>
                            </ul>
                        </div>
                        
                        <Link 
                            href="/dashboard-server"
                            className="inline-block w-full text-center bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition-colors"
                        >
                            View Server Dashboard
                        </Link>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <Link 
                        href="/"
                        className="text-blue-500 hover:text-blue-600 underline"
                    >
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default DashboardNav
