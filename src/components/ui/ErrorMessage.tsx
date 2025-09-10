import { AlertTriangle } from 'lucide-react';

interface ErrorMessageProps {
  message?: string;
}

export function ErrorMessage({ message = 'Something went wrong.' }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center text-red-500">
      <AlertTriangle className="w-12 h-12 mb-4" />
      <h3 className="text-2xl font-semibold mb-2">Oops!</h3>
      <p className="text-lg">{message}</p>
    </div>
  );
}