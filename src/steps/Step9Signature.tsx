import React, { useRef } from 'react';
import { useFormContext } from 'react-hook-form';
import SignatureCanvas from 'react-signature-canvas';
import { type FullFormData } from '../schemas/formSchema';
import { Eraser } from 'lucide-react';

export const Step9Signature: React.FC = () => {
  const { setValue, formState: { errors } } = useFormContext<FullFormData>();
  const sigCanvas = useRef<SignatureCanvas>(null);

  const clear = () => {
    sigCanvas.current?.clear();
    setValue('signature.signature', '');
  };

  const handleEnd = () => {
    if (sigCanvas.current) {
      setValue('signature.signature', sigCanvas.current.toDataURL());
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">E-Signature</h2>
        <p className="text-gray-500 mt-1">Sign in the box below to authorize your application</p>
      </div>

      <div className="max-w-md mx-auto">
        <div className="border-2 border-dashed border-gray-300 rounded-xl bg-white p-2 relative">
          <SignatureCanvas
            ref={sigCanvas}
            onEnd={handleEnd}
            canvasProps={{
              className: 'w-full h-64 rounded-lg cursor-crosshair',
            }}
          />
          <button
            type="button"
            onClick={clear}
            className="absolute bottom-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors text-gray-600"
            title="Clear signature"
          >
            <Eraser size={20} />
          </button>
        </div>
        {errors.signature?.signature && (
          <p className="text-red-500 text-xs mt-2 text-center">{errors.signature.signature.message}</p>
        )}

        <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
          <p className="text-xs text-yellow-800 leading-relaxed">
            By signing above, I certify that all information provided in this application is true and correct to the best of my knowledge. I authorize the lender to verify any information provided.
          </p>
        </div>
      </div>
    </div>
  );
};
