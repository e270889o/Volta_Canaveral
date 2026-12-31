import * as T from 'three';

// Load this module before Volta's land and light modules. Their global chunk
// edits assume a streamed height grid and shadow arrays absent from the pilot.
const stock={...T.ShaderChunk},clone=T.UniformsUtils.clone;
export function restoreStock(){
  Object.assign(T.ShaderChunk,stock);
  T.UniformsUtils.clone=clone;
}
