import { Element } from './Element.js';

export class TextElement extends Element {
    constructor(options = {}, animationManager) {
        super(options, animationManager);
        this.content = options.content || '';
        this.fontSize = options.fontSize || 16;
        this.fontFamily = options.fontFamily || 'sans-serif';
        this.color = options.color || '#000000';
        this.textAlign = options.textAlign || 'left';
        this.textBaseline = options.textBaseline || 'top';
    }

    render(context, canvas) {
        context.save();

        context.globalAlpha = this.opacity;
        context.font = `${this.fontSize}px ${this.fontFamily}`;
        context.fillStyle = this.color;
        context.textAlign = this.textAlign;
        context.textBaseline = this.textBaseline;

        let renderX = this.x;
        let renderY = this.y;

        // Handle 'center' positioning
        if (this.x === 'center') {
            renderX = canvas.width / 2;
            context.textAlign = 'center';
        }
        if (this.y === 'center') {
            renderY = canvas.height / 2;
            context.textBaseline = 'middle';
        }

        context.fillText(this.content, renderX, renderY);

        context.restore();
    }
}
