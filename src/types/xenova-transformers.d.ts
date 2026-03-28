// Type declarations for @xenova/transformers (optional dependency)
// This package provides local ML model inference for RAG embeddings

declare module '@xenova/transformers' {
  export type PipelineType = 'feature-extraction' | 'text-classification' | 'token-classification' | 'question-answering' | 'summarization' | 'translation' | 'text-generation' | 'text2text-generation' | 'fill-mask' | 'image-classification' | 'image-segmentation' | 'object-detection' | 'audio-classification' | 'automatic-speech-recognition' | 'image-to-text' | 'zero-shot-classification' | 'zero-shot-image-classification' | 'zero-shot-audio-classification' | 'zero-shot-object-detection' | 'embeddings';

  export interface PipelineOptions {
    quantized?: boolean;
    progress_callback?: (progress: unknown) => void;
    cache_dir?: string;
    local_files_only?: boolean;
    revision?: string;
  }

  export interface FeatureExtractionPipeline {
    (text: string | string[], options?: { pooling?: 'mean' | 'none' | 'cls'; normalize?: boolean }): Promise<{ data: Float32Array; dims: number[] }>;
  }

  export function pipeline(
    task: PipelineType,
    model?: string,
    options?: PipelineOptions
  ): Promise<FeatureExtractionPipeline>;

  export function env(): {
    cacheDir: string;
    localModelPath: string;
    allowRemoteModels: boolean;
    remoteHost: string;
    remotePathTemplate: string;
  };
}
