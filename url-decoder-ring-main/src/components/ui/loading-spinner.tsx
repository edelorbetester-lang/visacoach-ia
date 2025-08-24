import { Loader2, Brain } from "lucide-react";

const LoadingSpinner = ({ message = "Cargando..." }: { message?: string }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
    <div className="text-center">
      <div className="relative">
        <Brain className="w-16 h-16 text-blue-600 mx-auto mb-4" />
        <Loader2 className="w-8 h-8 animate-spin text-blue-500 absolute top-2 right-2" />
      </div>
      <p className="text-lg font-medium text-gray-700">{message}</p>
      <p className="text-sm text-gray-500 mt-2">Preparando su experiencia...</p>
    </div>
  </div>
);

export default LoadingSpinner;