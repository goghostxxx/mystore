import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
return (
<div className="flex flex-col items-center justify-center h-screen dark:text-white">
    <h1 className="text-6xl font-bold">404</h1>
    <p className="mt-4 text-xl">Page not found</p>
    <Link to="/" className="mt-6 text-blue-500 hover:underline">
    Go back home
    </Link>
</div>
);
};

export default NotFound;