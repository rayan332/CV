// Attend que le model-viewer soit complètement chargé
async function ensureModelReady(viewer) {
  if (viewer.model) return;
  await new Promise(resolve => viewer.addEventListener("load", resolve, { once: true }));
}

// Applique une texture sur le premier material du modèle
async function applyTextureToMaterials(viewer, textureUrl) {
  const material = viewer.model.materials[0];
  const texture = await viewer.createTexture(textureUrl);
  material.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
}

// Fonction globale appelée depuis Kotlin
globalThis.changeModelTexture = async function (viewer, textureUrl) {
  if (!viewer) {
    console.error("viewer introuvable!");
    return;
  }
  console.log(">> JS changeModelTexture", textureUrl)
  await ensureModelReady(viewer);
  await applyTextureToMaterials(viewer, textureUrl);
};
