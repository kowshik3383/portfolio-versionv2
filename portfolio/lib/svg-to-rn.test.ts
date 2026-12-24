import { describe, expect, it } from 'vitest';
import {
    convertSvg,
    generateRnCode,
    isValidSvg,
    parseSvgToRn,
} from './svg-to-rn';

describe('parseSvgToRn', () => {
    it('parses a basic svg with rect', () => {
        const svg = `<svg width="100" height="100"><rect x="10" y="20" width="50" height="60" fill="#0064E0" /></svg>`;
        const root = parseSvgToRn(svg);
        expect(root).not.toBeNull();
        expect(root?.tag).toBe('Svg');
        expect(root?.props.width).toBe(100);
        expect(root?.props.height).toBe(100);
        const rect = root?.children[0];
        expect(rect?.tag).toBe('Rect');
        expect(rect?.props.x).toBe(10);
        expect(rect?.props.fill).toBe('#0064E0');
    });

    it('parses groups with nested children', () => {
        const svg = `<svg width="200" height="200"><g transform="translate(10,20)"><circle cx="30" cy="40" r="5" fill="red" /><rect width="10" height="10" fill="blue" /></g></svg>`;
        const root = parseSvgToRn(svg);
        expect(root).not.toBeNull();
        const g = root?.children[0];
        expect(g?.tag).toBe('G');
        expect(g?.props.transform).toBe('translate(10,20)');
        expect(g?.children.length).toBe(2);
        expect(g?.children[0].tag).toBe('Circle');
        expect(g?.children[1].tag).toBe('Rect');
    });

    it('parses linear and radial gradients with stops', () => {
        const svg = `<svg width="100" height="100">
            <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#ff0000" />
                    <stop offset="100%" stop-color="#0000ff" />
                </linearGradient>
                <radialGradient id="rad1" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#fff" stop-opacity="0.5" />
                </radialGradient>
            </defs>
            <rect width="100" height="100" fill="url(#grad1)" />
        </svg>`;
        const root = parseSvgToRn(svg);
        expect(root).not.toBeNull();
        const defs = root?.children.find((c) => c.tag === 'Defs');
        expect(defs).not.toBeUndefined();
        const grad = defs?.children.find((c) => c.tag === 'LinearGradient');
        expect(grad).not.toBeUndefined();
        expect(grad?.props.id).toBe('grad1');
        expect(grad?.props.x1).toBe('0%');
        expect(grad?.children.length).toBe(2);
        expect(grad?.children[0].tag).toBe('Stop');
        expect(grad?.children[0].props.offset).toBe('0%');
        expect(grad?.children[0].props.stopColor).toBe('#ff0000');

        const rad = defs?.children.find((c) => c.tag === 'RadialGradient');
        expect(rad).not.toBeUndefined();
        expect(rad?.props.r).toBe('50%');
        expect(rad?.children[0].props.stopOpacity).toBe(0.5);
    });

    it('parses path and line elements', () => {
        const svg = `<svg width="100" height="100"><path d="M0 0 L50 50" fill="none" stroke="black" stroke-width="2" /><line x1="0" y1="0" x2="100" y2="100" stroke="gray" /></svg>`;
        const root = parseSvgToRn(svg);
        expect(root).not.toBeNull();
        const path = root?.children.find((c) => c.tag === 'Path');
        expect(path?.props.d).toBe('M0 0 L50 50');
        expect(path?.props.strokeWidth).toBe(2);
        const line = root?.children.find((c) => c.tag === 'Line');
        expect(line?.props.x1).toBe(0);
        expect(line?.props.x2).toBe(100);
    });
});

describe('convertSvg errors', () => {
    it('returns error for empty input', () => {
        const result = convertSvg('', 'tsx');
        expect(result.error).toBeTruthy();
        expect(result.code).toBe('');
    });

    it('returns error for whitespace-only input', () => {
        const result = convertSvg('   \n\n  ', 'jsx');
        expect(result.error).toBeTruthy();
    });

    it('returns error for non-svg markup', () => {
        const result = convertSvg('<div>not svg</div>', 'tsx');
        expect(result.error).toBeTruthy();
    });

    it('returns error for svg missing root svg element', () => {
        const result = convertSvg('<g><rect width="10" height="10" /></g>', 'tsx');
        expect(result.error).toBeTruthy();
    });

    it('returns successful conversion for valid svg', () => {
        const result = convertSvg('<svg width="50" height="50"><rect width="50" height="50" fill="red" /></svg>', 'tsx');
        expect(result.error).toBeNull();
        expect(result.code).toContain('Svg');
        expect(result.code).toContain('Rect');
    });
});

describe('isValidSvg', () => {
    it('returns true for valid svg', () => {
        expect(isValidSvg('<svg width="10" height="10" /></svg>')).toBe(true);
    });
    it('returns false for invalid svg', () => {
        expect(isValidSvg('not an svg')).toBe(false);
        expect(isValidSvg('')).toBe(false);
    });
});

describe('generateRnCode output', () => {
    it('produces tsx with import and default export', () => {
        const root = parseSvgToRn('<svg width="10" height="10"><rect width="10" height="10" /></svg>');
        expect(root).not.toBeNull();
        const code = generateRnCode(root!, 'tsx');
        expect(code).toContain("import { Svg } from 'react-native-svg';");
        expect(code).toContain('export default function SvgComponent(): JSX.Element');
        expect(code).toContain('<Svg');
        expect(code).toContain('<Rect');
    });

    it('produces jsx without JSX.Element type annotation', () => {
        const root = parseSvgToRn('<svg width="10" height="10" /></svg>');
        expect(root).not.toBeNull();
        const code = generateRnCode(root!, 'jsx');
        expect(code).toContain('export default function SvgComponent()');
        expect(code).not.toContain(': JSX.Element');
    });

    it('escapes special characters in attribute values', () => {
        const svg = `<svg width="10" height="10"><rect width="10" height="10" fill="a&amp;b" /></svg>`;
        const root = parseSvgToRn(svg);
        expect(root).not.toBeNull();
        const code = generateRnCode(root!, 'tsx');
        expect(code).toContain('fill={"a&amp;b"}');
    });
});
