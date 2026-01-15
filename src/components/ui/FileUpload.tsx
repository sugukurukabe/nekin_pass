'use client';

import { useState, useRef, useCallback } from 'react';
import { Upload, X, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface FileUploadProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // MB
  maxFiles?: number;
  className?: string;
  disabled?: boolean;
}

export function FileUpload({
  onFilesSelected,
  accept = '.pdf,.jpg,.jpeg,.png',
  multiple = false,
  maxSize = 10, // 10MB
  maxFiles = 5,
  className,
  disabled = false,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFiles = useCallback(
    (files: FileList | null): File[] => {
      if (!files) return [];

      const validFiles: File[] = [];
      const fileArray = Array.from(files);

      if (!multiple && fileArray.length > 1) {
        setError('ファイルは1つしか選択できません');
        return [];
      }

      if (fileArray.length > maxFiles) {
        setError(`最大${maxFiles}個まで選択できます`);
        return [];
      }

      for (const file of fileArray) {
        if (file.size > maxSize * 1024 * 1024) {
          setError(`${file.name}は${maxSize}MB以下のファイルを選択してください`);
          return [];
        }
        validFiles.push(file);
      }

      setError(null);
      return validFiles;
    },
    [multiple, maxFiles, maxSize]
  );

  const handleFiles = useCallback(
    (files: FileList | null) => {
      const validFiles = validateFiles(files);
      if (validFiles.length > 0) {
        onFilesSelected(validFiles);
      }
    },
    [onFilesSelected, validateFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  return (
    <div className={className}>
      <div
        className={cn(
          'border-2 border-dashed rounded-xl p-6 text-center transition-all',
          isDragging
            ? 'border-nenkin bg-nenkin-50'
            : 'border-gray-200 hover:border-gray-300',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
        onDragOver={disabled ? undefined : handleDragOver}
        onDragLeave={disabled ? undefined : handleDragLeave}
        onDrop={disabled ? undefined : handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="sr-only"
          disabled={disabled}
        />

        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
            <Upload className="w-6 h-6 text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700">
              ファイルをドラッグ＆ドロップ、またはタップして選択
            </p>
            <p className="text-xs text-gray-500 mt-1">
              PDF、JPG、PNG（{maxSize}MB以下）
            </p>
          </div>
        </div>
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

// アップロードされたファイルのリスト表示
interface FileListProps {
  files: File[];
  onRemove: (index: number) => void;
  className?: string;
}

export function FileList({ files, onRemove, className }: FileListProps) {
  if (files.length === 0) return null;

  return (
    <div className={cn('space-y-2 mt-4', className)}>
      <p className="text-sm font-medium text-gray-700">
        選択されたファイル ({files.length}個)
      </p>
      {files.map((file, index) => (
        <div
          key={index}
          className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
        >
          <FileText className="w-5 h-5 text-gray-400 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-800 truncate">{file.name}</p>
            <p className="text-xs text-gray-500">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
          <button
            onClick={() => onRemove(index)}
            className="p-1 hover:bg-gray-200 rounded"
            aria-label="ファイルを削除"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      ))}
    </div>
  );
}
