export * from "@/types";

export interface UploadFormData {
  file: File | null;
  targetRole: string;
  jobDescription: string;
}
