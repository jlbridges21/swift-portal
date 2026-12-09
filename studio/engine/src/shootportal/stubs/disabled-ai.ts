/**
 * Runtime stand-in for FreeCut's optional local-AI packages
 * (@huggingface/transformers, onnxruntime-web, kokoro-js).
 *
 * ShootPortal Studio does not ship them: several bundled models carry
 * non-commercial licences (e.g. MusicGen weights are CC-BY-NC), they download
 * multi-GB model weights from a third-party host at runtime, and Studio's
 * automatic editing is built on its own local, deterministic analysis instead.
 * The UI entry points for these features are removed in the ShootPortal build;
 * this module only exists so the remaining (unreachable) imports still bundle.
 */

const MESSAGE = 'Local AI models are not included in ShootPortal Studio.'

function disabled(): never {
  throw new Error(MESSAGE)
}

class DisabledModel {
  static from_pretrained(): never {
    return disabled()
  }
  constructor() {
    disabled()
  }
}

export const env: Record<string, unknown> = { backends: { onnx: { wasm: {} } }, wasm: {} }
export const pipeline = (): never => disabled()
export const AutoProcessor = DisabledModel
export const AutoTokenizer = DisabledModel
export const AutoModelForImageTextToText = DisabledModel
export const CLIPTextModelWithProjection = DisabledModel
export const CLIPVisionModelWithProjection = DisabledModel
export const Gemma4ForConditionalGeneration = DisabledModel
export const MusicgenForConditionalGeneration = DisabledModel
export const RawImage = DisabledModel
export const RawAudio = DisabledModel
export const KokoroTTS = DisabledModel
export const InferenceSession = DisabledModel
export const Tensor = DisabledModel

export default { env, pipeline }

