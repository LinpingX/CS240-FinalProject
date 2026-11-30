interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export function ErrorState({
  message = "เกิดข้อผิดพลาดในการโหลดข้อมูล กรุณาลองใหม่อีกครั้ง",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="alert alert-error max-w-md shadow-lg flex flex-col gap-3">
            <span className="font-semibold text-base">{message}</span>
            <button onClick={onRetry} className="btn btn-sm btn-neutral">
                ลองใหม่ (Retry)
            </button>
        </div>
    </div>
  );
}
 