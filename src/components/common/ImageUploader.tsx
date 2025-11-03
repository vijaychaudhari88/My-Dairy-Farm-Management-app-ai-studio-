import React, { useState, useRef } from 'react';
import { Camera, Image as ImageIcon, X } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

interface ImageUploaderProps {
  onImageSelected: (base64: string | null) => void;
  initialImage: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, initialImage }) => {
  const { t } = useTranslation();
  const [preview, setPreview] = useState<string | null>(initialImage);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreview(base64String);
        onImageSelected(base64String);
      };
      reader.readAsDataURL(file);
    }
    event.target.value = ''; // Reset input to allow re-selection of the same file
  };

  const handleRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    onImageSelected(null);
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        {t('animalPhoto')}
      </label>
      <div className="flex items-center gap-4">
        <div className="w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-600">
          {preview ? (
            <img src={preview} alt="Animal preview" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-10 h-10 text-gray-400 dark:text-gray-500" />
          )}
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600"
          >
            <Camera size={16} />
            {t('uploadPhoto')}
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
          {preview && (
            <button
              type="button"
              onClick={handleRemoveImage}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/50 border border-red-200 dark:border-red-800 rounded-md hover:bg-red-100 dark:hover:bg-red-900"
            >
              <X size={16} />
              {t('removePhoto')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;
