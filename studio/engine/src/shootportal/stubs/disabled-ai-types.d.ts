// Type-checking stand-in for the local-AI packages ShootPortal does not install
// (runtime stand-in: disabled-ai.ts, wired by vite.shootportal.config.ts).
// Mapped via tsconfig.shootportal.json `paths`; everything is `any` because the
// importing upstream modules are unreachable in the ShootPortal build.
/* eslint-disable @typescript-eslint/no-explicit-any */
export declare const env: any
export declare const pipeline: any
export declare const AutoProcessor: any
export declare const AutoTokenizer: any
export declare const AutoModelForImageTextToText: any
export declare const CLIPTextModelWithProjection: any
export declare const CLIPVisionModelWithProjection: any
export declare const Gemma4ForConditionalGeneration: any
export declare const MusicgenForConditionalGeneration: any
export declare const RawImage: any
export type RawImage = any
export declare const RawAudio: any
export declare const KokoroTTS: any
export declare const InferenceSession: any
export declare const Tensor: any
export type FeatureExtractionPipeline = any
export type PreTrainedTokenizer = any
export type Processor = any
export type PreTrainedModel = any
export type ProgressInfo = any
declare const _default: any
export default _default
