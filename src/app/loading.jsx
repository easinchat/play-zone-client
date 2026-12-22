import { Spinner } from "@heroui/react";

const Loading = () => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <Spinner size="lg" color="primary" />
      <p className="text-gray-500">Loading, please wait...</p>
    </div>
  );
};

export default Loading;
