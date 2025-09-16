import { it, expect } from './minitest.js';
import { Animation } from '../src/AnimationManager.js';

it('should correctly update the animation property over time', () => {
    // Mock an element object
    const mockElement = { opacity: 0 };

    const anim = new Animation({
        element: mockElement,
        property: 'opacity',
        from: 0,
        to: 1,
        duration: 1, // 1 second
    });

    // At the start, the value should be the 'from' value
    expect(mockElement.opacity).toBe(0);

    // After 500ms (halfway), the value should be 0.5
    anim.update(500);
    expect(mockElement.opacity).toBe(0.5);

    // After another 500ms (end of animation), the value should be the 'to' value
    anim.update(500);
    expect(mockElement.opacity).toBe(1);
});

it('should signal when the animation is finished', () => {
    const mockElement = { x: 0 };
    const anim = new Animation({
        element: mockElement,
        property: 'x',
        from: 0,
        to: 100,
        duration: 1,
    });

    // Animation is not finished after 500ms
    let isFinished = anim.update(500);
    expect(isFinished).toBe(false);

    // Animation IS finished after another 500ms
    isFinished = anim.update(500);
    expect(isFinished).toBe(true);

    // A subsequent update should still report it as finished
    isFinished = anim.update(100);
    expect(isFinished).toBe(true);
});
