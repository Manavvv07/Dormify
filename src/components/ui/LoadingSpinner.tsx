import { Loader2 } from 'lucide-react';

export function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-20">
      <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
    </div>
  );
}