import { Element } from './Element.js';

// Basic sanitizer to prevent rendering unintended HTML.
const sanitize = (str) => {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        "/": '&#x2F;',
    };
    const reg = /[&<>"'/]/ig;
    return str.replace(reg, (match)=>(map[match]));
};

export class TextElement extends Element {
    constructor(options = {}, animationManager) {
        super(options, animationManager);
        // The content is stored raw, and sanitized upon rendering.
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

        // Sanitize the content right before rendering it to the canvas.
        const sanitizedContent = sanitize(this.content);
        context.fillText(sanitizedContent, renderX, renderY);

        context.restore();
    }
}
