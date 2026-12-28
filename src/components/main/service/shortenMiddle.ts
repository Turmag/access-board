let context: CanvasRenderingContext2D | null;
const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;

export function shortenMiddle(text: string, width: number, font: string): string {
    context ??= document.createElement('canvas').getContext('2d');
    if (!context) return text;
    context.font = font;
    if (context.measureText(text).width <= width) return text;

    const letters = segmenter ? Array.from(segmenter.segment(text), part => part.segment) : [...text];
    const shorten = (count: number) => `${letters.slice(0, Math.ceil(count / 2)).join('')
    }...${letters.slice(letters.length - Math.floor(count / 2)).join('')}`;

    // Find the largest number of visible characters that fits the column.
    let low = 0;
    let high = letters.length - 1;
    while (low < high) {
        const mid = Math.ceil((low + high) / 2);
        if (context.measureText(shorten(mid)).width <= width) low = mid;
        else high = mid - 1;
    }
    return shorten(low);
}
