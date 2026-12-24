import { describe, expect, it } from 'vitest';
import { convertSvg, isValidSvg } from './svg-to-rn';

describe('svg-to-rn converter smoke', () => {
    it('converts a valid svg end-to-end in the browser environment', () => {
        const svg =
            '<svg width="24" height="24"><circle cx="12" cy="12" r="10" fill="#0064E0" /></svg>';
        const tsx = convertSvg(svg, 'tsx');
        expect(tsx.error).toBeNull();
        expect(tsx.code).toContain('Svg');
        expect(tsx.code).toContain('Circle');
        expect(tsx.code).toContain('react-native-svg');

        const jsx = convertSvg(svg, 'jsx');
        expect(jsx.error).toBeNull();
        expect(jsx.code).not.toContain(': JSX.Element');
    });

    it('reports invalid svg clearly', () => {
        const result = convertSvg('<div>not svg</div>', 'tsx');
        expect(result.error).toBeTruthy();
        expect(isValidSvg('<div>not svg</div>')).toBe(false);
    });
});
