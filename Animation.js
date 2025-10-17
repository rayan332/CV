// animation.js

export function initModelViewer(containerId, modelPath) {
  const modelViewer = document.querySelector('#' + containerId);
  const controlsPanel = modelViewer.querySelector('.controls');
  const blend_model_selection = modelViewer.querySelector('#blend-model-selection');

  function changeModel(modelName) {
    modelViewer.setAttribute('src', modelPath + modelName);
  }

  function updateAnimation(event) {
    const id = event.target.id;
    const value = parseFloat(event.target.value);
    if (modelViewer.appendAnimation) {
      modelViewer.appendAnimation(id, { weight: value });
    }
  }

  function loadModelAnimations() {
    controlsPanel.innerHTML = '';
    const animations = modelViewer.availableAnimations || [];
    if (blend_model_selection.value === 'soldier.glb') {
      modelViewer.setAttribute('camera-orbit', '180deg');
    } else {
      modelViewer.removeAttribute('camera-orbit');
    }
    animations.forEach(name => {
      if (name !== 'TPose') {
        const label = document.createElement('label');
        label.htmlFor = name;
        label.textContent = name;
        const input = document.createElement('input');
        input.type = 'range';
        input.min = '0'; input.max = '1'; input.step = '0.01';
        input.value = '0'; input.id = name;
        input.addEventListener('input', updateAnimation);
        controlsPanel.appendChild(label);
        controlsPanel.appendChild(input);
      }
    });
  }

  blend_model_selection.addEventListener('change', (e) => {
    changeModel(e.target.value);
  });

  modelViewer.addEventListener('load', loadModelAnimations);

  changeModel(blend_model_selection.value);
}
