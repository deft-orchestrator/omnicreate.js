export class AnimationManager {
    constructor(project) {
        this.project = project; // Keep a reference to the project
        this.activeAnimations = [];
    }

    // Add a new animation to be processed and ensure the loop is running
    addAnimation(animation) {
        this.activeAnimations.push(animation);
        this.project._startLoopIfNeeded(); // Tell the project to wake up
    }

    // Update all active animations
    update(deltaTime) {
        // Iterate backwards because we might remove items
        for (let i = this.activeAnimations.length - 1; i >= 0; i--) {
            const anim = this.activeAnimations[i];
            const isFinished = anim.update(deltaTime);

            if (isFinished) {
                // Remove the animation and call its onComplete callback
                this.activeAnimations.splice(i, 1);
                if (anim.onComplete) {
                    anim.onComplete();
                }
            }
        }
    }
}

// Represents a single, concrete animation running on an element property
export class Animation {
    constructor({ element, property, from, to, duration, onComplete }) {
        this.element = element;
        this.property = property;
        this.from = from;
        this.to = to;
        this.duration = duration * 1000; // Convert seconds to ms
        this.onComplete = onComplete;

        this.elapsedTime = 0;

        // Initialize the property
        this.element[this.property] = this.from;
    }

    update(deltaTime) {
        this.elapsedTime += deltaTime;

        if (this.elapsedTime >= this.duration) {
            this.element[this.property] = this.to; // Snap to final value
            return true; // Animation is finished
        }

        const progress = this.elapsedTime / this.duration;
        this.element[this.property] = this.from + (this.to - this.from) * progress;

        return false; // Still running
    }
}

// Represents a delay
export class WaitAnimation {
    constructor({ duration, onComplete }) {
        this.duration = duration * 1000; // seconds to ms
        this.onComplete = onComplete;
        this.elapsedTime = 0;
    }

    update(deltaTime) {
        this.elapsedTime += deltaTime;
        return this.elapsedTime >= this.duration;
    }
}
