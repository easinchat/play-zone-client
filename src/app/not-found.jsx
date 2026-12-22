import Link from "next/link";
import { Button } from "@heroui/react";

const NotFound = () => {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-7xl font-bold text-primary">404</h1>

      <h2 className="mt-4 text-2xl font-semibold">Page Not Found!</h2>

      <p className="mt-2 text-gray-500">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link href="/" className="mt-6">
        <Button color="primary">Back to Home</Button>
      </Link>
    </div>
  );
};

export default NotFound;
