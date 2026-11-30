interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export function ErrorState({
  message = "เกิดข้อผิดพลาดในการโหลดข้อมูล กรุณาลองใหม่อีกครั้ง",
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
        <div className="alert alert-error max-w-md shadow-lg flex flex-col gap-3">
            <span className="font-semibold text-base">{message}</span>
            <button
              type="button"
              onClick={onRetry}
              className="btn btn-neutral min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral"
            >
                ลองใหม่ (Retry)
            </button>
        </div>
    </div>
  );
}
 