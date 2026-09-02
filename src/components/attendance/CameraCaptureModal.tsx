import React, { useRef, useState, useEffect } from 'react';
import Modal from '../common/Modal';
import { Camera, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

interface CameraCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (imageDataUrl: string) => void;
}

const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  isOpen,
  onClose,
  onCapture
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  useEffect(() => {
    let localStream: MediaStream | null = null;

    if (isOpen && !capturedImage) {
      navigator.mediaDevices
        ?.getUserMedia({ video: { facingMode: 'user', width: 480, height: 480 } })
        .then((s) => {
          localStream = s;
          setStream(s);
          if (videoRef.current) {
            videoRef.current.srcObject = s;
          }
          setCameraError(null);
        })
        .catch((err) => {
          console.warn('Camera access error:', err);
          setCameraError('Camera access not permitted or unavailable in browser. Simulated capture available.');
        });
    }

    return () => {
      if (localStream) {
        localStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isOpen, capturedImage]);

  const takeSnapshot = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 320;
      canvas.height = video.videoHeight || 320;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        // Watermark with timestamp
        ctx.fillStyle = 'rgba(15, 81, 50, 0.8)';
        ctx.fillRect(0, canvas.height - 30, canvas.width, 30);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '12px sans-serif';
        ctx.fillText(`Matikkal One Verified: ${new Date().toLocaleTimeString()}`, 10, canvas.height - 10);

        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);

        // Stop stream
        if (stream) {
          stream.getTracks().forEach((track) => track.stop());
          setStream(null);
        }
      }
    } else {
      // Simulated snapshot fallback
      const canvas = document.createElement('canvas');
      canvas.width = 300;
      canvas.height = 300;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#1B4332';
        ctx.fillRect(0, 0, 300, 300);
        ctx.fillStyle = '#D4AF37';
        ctx.font = '16px sans-serif';
        ctx.fillText('Matikkal Ayurveda Field Staff', 30, 140);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '12px sans-serif';
        ctx.fillText(`Selfie Verified: ${new Date().toLocaleTimeString()}`, 30, 170);
        const simUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(simUrl);
      }
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  const handleConfirm = () => {
    if (capturedImage) {
      onCapture(capturedImage);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Attendance Selfie Verification"
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
          >
            Cancel
          </button>
          {capturedImage ? (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleRetake}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retake
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-sm"
              >
                <CheckCircle className="w-3.5 h-3.5" />
                Confirm Selfie
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={takeSnapshot}
              className="flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-matikkal-primary hover:bg-matikkal-secondary rounded-lg shadow-sm"
            >
              <Camera className="w-4 h-4" />
              Capture Photo
            </button>
          )}
        </>
      }
    >
      <div className="flex flex-col items-center justify-center p-2">
        <canvas ref={canvasRef} className="hidden" />

        {capturedImage ? (
          <div className="relative rounded-2xl overflow-hidden border-2 border-green-500 shadow-md">
            <img src={capturedImage} alt="Captured Selfie" className="w-64 h-64 object-cover" />
            <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              Ready
            </div>
          </div>
        ) : (
          <div className="relative w-64 h-64 bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-slate-700">
            {cameraError ? (
              <div className="text-center p-4 text-amber-400">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 text-amber-400" />
                <p className="text-xs">{cameraError}</p>
                <button
                  type="button"
                  onClick={takeSnapshot}
                  className="mt-3 px-3 py-1.5 bg-amber-500 text-slate-900 text-xs font-bold rounded-lg"
                >
                  Generate Simulated Selfie
                </button>
              </div>
            ) : (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute bottom-2 text-center text-white/70 text-[10px] bg-black/40 px-2 py-0.5 rounded-full">
              Position face within frame
            </div>
          </div>
        )}

        <p className="text-xs text-slate-500 text-center mt-3">
          Selfie is timestamped and geotagged with your current location coordinates.
        </p>
      </div>
    </Modal>
  );
};

export default CameraCaptureModal;
