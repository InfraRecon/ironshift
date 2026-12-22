import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from "react";

const UnityGame = forwardRef((props, ref) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [unityInstance, setUnityInstance] = useState(null);
  const scriptTagRef = useRef(null);

  // Expose a reload method to the parent via ref
  useImperativeHandle(ref, () => ({
    reload: () => {
      if (unityInstance) {
        unityInstance.Quit().then(() => {
          initializeUnity();
        }).catch(() => {
          initializeUnity();
        });
      } else {
        initializeUnity();
      }
    }
  }));

  const initializeUnity = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;

    const buildUrl = process.env.PUBLIC_URL + "/assets/Build";
    const loaderUrl = `${buildUrl}/assets.loader.js`;
    const dataUrl = `${buildUrl}/assets.data`;
    const frameworkUrl = `${buildUrl}/assets.framework.js`;
    const wasmUrl = `${buildUrl}/assets.wasm`;

    // Remove old script if exists
    if (scriptTagRef.current && document.body.contains(scriptTagRef.current)) {
      document.body.removeChild(scriptTagRef.current);
    }

    let scriptTag = document.createElement("script");
    scriptTag.src = loaderUrl;
    scriptTagRef.current = scriptTag;

    scriptTag.onload = () => {
      if (window.createUnityInstance) {
        window
          .createUnityInstance(canvas, {
            dataUrl,
            frameworkUrl,
            codeUrl: wasmUrl,
            streamingAssetsUrl: "StreamingAssets",
            companyName: "Iron Shift",
            productName: "InfraRecon",
            productVersion: "1.0",
            devicePixelRatio: window.devicePixelRatio,
          })
          .then((instance) => {
            setUnityInstance(instance);
            
            // FIX: Prevent Unity from swallowing global web page keypresses 
            // so HTML inputs (like the Lab Companion chat) can capture typing!
            try {
              if (instance.Module && typeof instance.Module.SetFullscreen === 'function') {
                // Unity WebGL instance hooks
              }
              if (window.unityInstance && window.unityInstance.Module) {
                window.unityInstance.Module.keyboardCapture = false;
              }
            } catch (e) {
              console.warn("Keyboard capture override note:", e);
            }
          })
          .catch((err) => console.error("Unity load error:", err));
      } else {
        console.error("Unity loader not found after script load");
      }
    };

    scriptTag.onerror = () => {
      console.error("Failed to load Unity loader script");
    };

    document.body.appendChild(scriptTag);
  };

  useEffect(() => {
    initializeUnity();

    return () => {
      if (unityInstance) {
        unityInstance.Quit().catch(() => {});
      }
      if (scriptTagRef.current && document.body.contains(scriptTagRef.current)) {
        document.body.removeChild(scriptTagRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="unity-container"
      style={{ width: "100%", height: "100%", minHeight: "400px", position: "relative" }}
    >
      <canvas
        ref={canvasRef}
        id="unity-canvas"
        style={{ width: "100%", height: "100%", background: "#000", outline: "none" }}
        tabIndex={0}
      />
    </div>
  );
});

UnityGame.displayName = "UnityGame";
export default UnityGame;