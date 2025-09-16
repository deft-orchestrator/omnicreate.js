import { Animation, WaitAnimation } from '../AnimationManager.js';

export class Element {
    constructor(options = {}, animationManager) {
        this.x = options.x || 0;
        this.y = options.y || 0;
        this.opacity = options.opacity !== undefined ? options.opacity : 1;

        this.animationManager = animationManager;
        this._animationQueue = [];
        this._isProcessingQueue = false;
    }

    // This is the private method that processes the next animation in the queue
    _processQueue() {
        if (this._isProcessingQueue || this._animationQueue.length === 0) {
            this._isProcessingQueue = false;
            return;
        }

        this._isProcessingQueue = true;
        const nextAnimation = this._animationQueue.shift();

        nextAnimation.onComplete = () => {
            this._isProcessingQueue = false;
            this._processQueue();
        };

        this.animationManager.addAnimation(nextAnimation);
    }

    // Add a command to the queue and start processing if not already running
    _enqueue(animation) {
        this._animationQueue.push(animation);
        if (!this._isProcessingQueue) {
            this._processQueue();
        }
        return this; // Return for chaining
    }

    // --- Chainable API Methods ---

    fadeIn({ duration = 1 }) {
        this.opacity = 0; // Start transparent
        const anim = new Animation({
            element: this,
            property: 'opacity',
            from: 0,
            to: 1,
            duration: duration,
        });
        return this._enqueue(anim);
    }

    fadeOut({ duration = 1 }) {
        const anim = new Animation({
            element: this,
            property: 'opacity',
            from: this.opacity,
            to: 0,
            duration: duration,
        });
        return this._enqueue(anim);
    }

    wait(duration) {
        const anim = new WaitAnimation({ duration });
        return this._enqueue(anim);
    }

    // This method must be implemented by subclasses
    render(context) {
        throw new Error("The 'render' method must be implemented by a subclass of Element.");
    }
}
