import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { type FullFormData } from '../schemas/formSchema';
import { Upload, X, Loader2 } from 'lucide-react';
import imageCompression from 'browser-image-compression';

const DOCS = [
  { id: 'panCard', label: 'PAN Card' },
  { id: 'aadhaarCard', label: 'Aadhaar Card' },
  { id: 'incomeProof', label: 'Income Proof (3 months salary slip/ITR)' },
] as const;

export const Step7Documents: React.FC = () => {
  const { setValue, formState: { errors } } = useFormContext<FullFormData>();
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [compressing, setCompressing] = useState<Record<string, boolean>>({});

  const docErrors = errors.documents as any;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCompressing(prev => ({ ...prev, [id]: true }));

    try {
      let fileToUpload = file;
      if (file.type.startsWith('image/')) {
        const options = {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
          useWebWorker: true,
        };
        fileToUpload = await imageCompression(file, options);
      }

      // Store file in an array as expected by some handlers, but consistent with component logic
      setValue(`documents.${id}` as any, fileToUpload);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews(prev => ({ ...prev, [id]: reader.result as string }));
      };
      reader.readAsDataURL(fileToUpload);
    } catch (error) {
      console.error('Compression error:', error);
    } finally {
      setCompressing(prev => ({ ...prev, [id]: false }));
    }
  };

  const removeFile = (id: string) => {
    setValue(`documents.${id}` as any, null);
    setPreviews(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Document Upload</h2>
        <p className="text-gray-500 mt-1">Upload clear copies of your documents</p>
      </div>

      <div className="space-y-4">
        {DOCS.map((doc) => (
          <div key={doc.id} className="p-4 border rounded-xl bg-gray-50">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700">{doc.label}</label>
              {previews[doc.id] && (
                <button
                  type="button"
                  onClick={() => removeFile(doc.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {previews[doc.id] ? (
              <div className="relative group">
                <img
                  src={previews[doc.id]}
                  alt={doc.label}
                  className="h-32 w-full object-cover rounded-lg border"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                  <span className="text-white text-xs font-medium">Click X to change</span>
                </div>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-32 w-full border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                {compressing[doc.id] ? (
                  <Loader2 className="animate-spin text-primary-500" size={32} />
                ) : (
                  <>
                    <Upload className="text-gray-400 mb-2" size={32} />
                    <span className="text-xs text-gray-500">Click to upload (JPG, PNG, PDF)</span>
                  </>
                )}
                <input
                  type="file"
                  className="hidden"
                  accept="image/*,application/pdf"
                  onChange={(e) => handleFileChange(e, doc.id)}
                />
              </label>
            )}
            {docErrors?.[doc.id] && (
              <p className="text-red-500 text-xs mt-1">{docErrors[doc.id].message}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
