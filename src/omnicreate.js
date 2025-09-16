// OmniCreate.js - Main Library File
import { TextElement } from './elements/TextElement.js';
import { ShapeElement } from './elements/ShapeElement.js';
import { AnimationManager } from './AnimationManager.js';

// A registry for all available element types
const elementRegistry = {
    text: TextElement,
    shape: ShapeElement,
    // 'image': ImageElement, // To be added later
};

class Scene {
    constructor(project) {
        this.project = project; // Scenes need a reference to the project for rendering
        this.elements = [];
    }

    addElement(type, options) {
        const ElementClass = elementRegistry[type];
        if (!ElementClass) {
            throw new Error(`Element type "${type}" is not registered.`);
        }
        // Pass the project's animation manager to the element
        const element = new ElementClass(options, this.project.animationManager);
        this.elements.push(element);
        return element; // Return for chaining
    }

    render(context, canvas) {
        this.elements.forEach(element => {
            element.render(context, canvas);
        });
    }
}

class Project {
    constructor(options) {
        const targetElement = document.querySelector(options.target);
        if (!targetElement) {
            throw new Error(`Target element "${options.target}" not found.`);
        }

        this.canvas = document.createElement('canvas');
        this.context = this.canvas.getContext('2d');
        targetElement.appendChild(this.canvas);

        this.animationManager = new AnimationManager(this); // Pass project reference
        this.scenes = [];
        this.activeScene = null;

        this.setSize(targetElement.clientWidth, targetElement.clientHeight);

        this.isRunning = false;
        this.lastTime = 0;
        this._loop = this._loop.bind(this);
    }

    setSize(width, height) {
        this.canvas.width = width;
        this.canvas.height = height;
    }

    createScene() {
        const scene = new Scene(this);
        this.scenes.push(scene);
        if (!this.activeScene) {
            this.activeScene = scene;
        }
        return scene;
    }

    // This can be called manually, but the loop will also start automatically
    play() {
        this._startLoopIfNeeded();
    }

    // Internal method to start the loop only if it's not already running
    _startLoopIfNeeded() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = performance.now();
        requestAnimationFrame(this._loop);
    }

    _loop(currentTime) {
        // The loop can be stopped from outside by setting isRunning to false
        if (!this.isRunning) return;

        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        // Update animations
        this.animationManager.update(deltaTime);

        // Render visuals
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
        if (this.activeScene) {
            this.activeScene.render(this.context, this.canvas);
        }

        // If there are no more animations, stop the loop
        if (this.animationManager.activeAnimations.length > 0) {
            requestAnimationFrame(this._loop);
        } else {
            this.isRunning = false;
        }
    }
}

// Export a factory function instead of a global object
export function createProject(options) {
    return new Project(options);
}
