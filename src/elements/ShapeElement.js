import { Element } from './Element.js';

export class ShapeElement extends Element {
    constructor(options = {}, animationManager) {
        super(options, animationManager);
        this.shapeType = options.type || 'rect'; // 'rect' or 'circle'
        this.width = options.width || 100;
        this.height = options.height || 100;
        this.radius = options.radius || 50;
        this.color = options.color || '#FFFFFF';
    }

    render(context, canvas) {
        context.save();
        context.globalAlpha = this.opacity;
        context.fillStyle = this.color;

        let renderX = this.x;
        let renderY = this.y;

        // Handle 'center' positioning for shapes
        if (this.x === 'center') {
            renderX = (canvas.width - this.width) / 2;
        }
        if (this.y === 'center') {
            renderY = (canvas.height - this.height) / 2;
        }

        if (this.shapeType === 'rect') {
            context.fillRect(renderX, renderY, this.width, this.height);
        } else if (this.shapeType === 'circle') {
            context.beginPath();
            // For circles, x/y is the center, so we adjust
            const centerX = (this.x === 'center') ? canvas.width / 2 : this.x;
            const centerY = (this.y === 'center') ? canvas.height / 2 : this.y;
            context.arc(centerX, centerY, this.radius, 0, Math.PI * 2);
            context.fill();
        }

        context.restore();
    }
}
