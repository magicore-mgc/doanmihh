# CRT core — provenance

This folder holds the CRT shader renderer plus our own screen painter.

## Third-party files (do not edit)

| File | Origin | SHA-256 |
| --- | --- | --- |
| `crtRenderer.js` | `@designcodeio/threeui@1.2.0` → `lib-dist/shaders/crt/crtRenderer.js` | `56bb10d1f4e5678094a9e9cc09a3780cd3a570cb3607e1de97cbe73fedb66fa5` |
| `crtShaders.js` | `@designcodeio/threeui@1.2.0` → `lib-dist/shaders/crt/crtShaders.js` | `ef2c150595ff50adff682ab5a90061c49af49dd77fd5c0f376341de0d1f7922` |

Both files are copied byte-for-byte from the MIT-licensed npm package. See `LICENSE`.
The fragment shader is identical to the ThreeUI source bundle (verified byte-for-byte),
so the curvature, scanlines, chroma split and transport noise are the authored ones.

Keep them untouched. If the package is upgraded, re-copy and update the hashes.

## Our files

| File | Purpose |
| --- | --- |
| `crtScreens.js` | `CRT_STYLES` + the `blue-screen` painter, which draws the interactive terminal |
| `terminal-frame.js` | Mutable frame shared between React and the painter |
| `hit-test.js` | Maps pointer coordinates through the shader's curve onto the text canvas |

The renderer calls `CRT_SCREENS[variant](context, width, height, time)`; that painter is
our seam. Replacing `crtScreens.js` is why this folder exists — the npm package hard-codes
its own painters and its `exports` map blocks deep imports.
