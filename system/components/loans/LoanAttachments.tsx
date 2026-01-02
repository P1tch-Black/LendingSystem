"use client";

import { useState } from "react";
import { LoanAttachment } from "@/types";
import { File, Download, Eye, Trash2, Upload } from "lucide-react";
import FileUploadModal from "./FileUploadModal";
import FileViewerModal from "./FileViewerModal";

interface LoanAttachmentsProps {
  loanId: string;
  attachments: LoanAttachment[];
  onUpload: (file: File, description: string) => Promise<void>;
  onDelete: (attachmentId: string) => Promise<void>;
}

export default function LoanAttachments({
  loanId,
  attachments,
  onUpload,
  onDelete,
}: LoanAttachmentsProps) {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [viewerState, setViewerState] = useState<{
    isOpen: boolean;
    fileUrl: string;
    fileName: string;
  }>({
    isOpen: false,
    fileUrl: "",
    fileName: "",
  });

  const handleView = (attachment: LoanAttachment) => {
    setViewerState({
      isOpen: true,
      fileUrl: attachment.fileUrl,
      fileName: attachment.fileName,
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Attachments</h3>
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700"
          >
            <Upload className="w-4 h-4" />
            Upload File
          </button>
        </div>
        <div className="divide-y divide-gray-200">
          {attachments.length === 0 ? (
            <div className="px-6 py-8 text-center text-gray-500">
              No attachments yet
            </div>
          ) : (
            attachments.map((attachment) => (
              <div
                key={attachment.id}
                className="px-6 py-4 flex items-center justify-between hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <File className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {attachment.fileName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(attachment.fileSize)} •{" "}
                      {new Date(attachment.uploadedAt).toLocaleDateString()}
                    </p>
                    {attachment.description && (
                      <p className="text-xs text-gray-600 mt-1">
                        {attachment.description}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleView(attachment)}
                    className="p-2 text-gray-400 hover:text-emerald-600"
                    title="View"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <a
                    href={attachment.fileUrl}
                    download={attachment.fileName}
                    className="p-2 text-gray-400 hover:text-emerald-600"
                    title="Download"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => onDelete(attachment.id)}
                    className="p-2 text-gray-400 hover:text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <FileUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={onUpload}
        loanId={loanId}
      />

      <FileViewerModal
        isOpen={viewerState.isOpen}
        onClose={() =>
          setViewerState({ isOpen: false, fileUrl: "", fileName: "" })
        }
        fileUrl={viewerState.fileUrl}
        fileName={viewerState.fileName}
      />
    </>
  );
}
