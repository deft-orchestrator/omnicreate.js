import { createProject } from '../src/omnicreate.js';

console.log("OmniCreate.js test file loaded.");

// 1. Initialize the project
const project = createProject({ target: '#myCanvas' });

// 2. Create a scene
const scene = project.createScene();

// 3. Add an element and chain animations
console.log("Adding element with animation chain...");
scene.addElement('text', {
    content: 'Hello, OmniCreate!',
    x: 'center',
    y: 'center',
    fontSize: 90,
    color: '#FFFFFF'
})
.fadeIn({ duration: 1 })    // Fade in over 1 second
.wait(3)                    // Wait for 3 seconds
.fadeOut({ duration: 1 });  // Fade out over 1 second

console.log("Animation chain created. Starting the player.");

// 4. Play the project
project.play();

// We should see the text fade in, hold, and then fade out.
