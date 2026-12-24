export type OutputLang = 'tsx' | 'jsx';

export interface RnElement {
    tag: string;
    props: Record<string, string | number>;
    children: RnElement[];
}

const SVG_TO_RN_TAG: Record<string, string> = {
    svg: 'Svg',
    rect: 'Rect',
    circle: 'Circle',
    ellipse: 'Ellipse',
    line: 'Line',
    polyline: 'Polyline',
    polygon: 'Polygon',
    path: 'Path',
    g: 'G',
    defs: 'Defs',
    lineargradient: 'LinearGradient',
    radialgradient: 'RadialGradient',
    stop: 'Stop',
    use: 'Use',
};

const SVG_ATTR_TO_RN_PROP: Record<string, string> = {
    'stroke-width': 'strokeWidth',
    'stop-color': 'stopColor',
    'stop-opacity': 'stopOpacity',
    'gradientUnits': 'gradientUnits',
    'gradientTransform': 'gradientTransform',
    'xlink:href': 'href',
};

const KNOWN_PROPS = new Set([
    'width', 'height', 'viewBox', 'x', 'y', 'rx', 'ry', 'cx', 'cy', 'r',
    'x1', 'y1', 'x2', 'y2', 'points', 'd', 'fill', 'stroke', 'strokeWidth',
    'opacity', 'transform', 'offset', 'stopColor', 'stopOpacity',
    'gradientUnits', 'gradientTransform', 'href', 'id',
]);

function toCamelCase(name: string): string {
    return name.replace(/[-_](.)/g, (_m, c) => c.toUpperCase());
}

function normalizeProp(name: string): string | null {
    if (Object.prototype.hasOwnProperty.call(SVG_ATTR_TO_RN_PROP, name)) {
        return SVG_ATTR_TO_RN_PROP[name];
    }
    const camel = toCamelCase(name);
    return KNOWN_PROPS.has(camel) ? camel : null;
}

function isNumeric(value: string): boolean {
    return /^-?\d+(\.\d+)?$/.test(value);
}

function formatValue(value: string): string | number {
    if (isNumeric(value)) {
        return Number(value);
    }
    return value;
}

function escapeJsxString(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function elementFromNode(node: Node): RnElement | null {
    if (node.nodeType !== Node.ELEMENT_NODE) {
        return null;
    }
    const el = node as Element;
    const tagName = el.tagName.toLowerCase();
    const tag = SVG_TO_RN_TAG[tagName];
    if (!tag) {
        return null;
    }

    const props: Record<string, string | number> = {};
    for (let i = 0; i < el.attributes.length; i++) {
        const attr = el.attributes[i];
        const prop = normalizeProp(attr.name);
        if (!prop) continue;
        props[prop] = formatValue(attr.value);
    }

    const children: RnElement[] = [];
    for (let i = 0; i < el.childNodes.length; i++) {
        const child = elementFromNode(el.childNodes[i]);
        if (child) children.push(child);
    }

    return { tag, props, children };
}

export function parseSvgToRn(svg: string): RnElement | null {
    const trimmed = svg.trim();
    if (!trimmed) return null;

    // Normalize a self-closing root <svg /> into paired tags so DOMParser
    // (jsdom) does not emit a parsererror document in strict XML mode.
    const normalized = trimmed
        .replace(/<svg\b([^>]*)\/>/i, '<svg$1></svg>')
        .replace(/<\/svg>\s*<\/svg>/i, '</svg>');

    let doc: Document;
    let parseError = false;
    try {
        doc = new DOMParser().parseFromString(normalized, 'image/svg+xml');
    } catch {
        parseError = true;
    }
    if (parseError || !doc.documentElement || doc.documentElement.tagName.toLowerCase() !== 'svg') {
        try {
            doc = new DOMParser().parseFromString(normalized, 'text/xml');
        } catch {
            return null;
        }
    }

    const svgEl = doc.documentElement;
    if (!svgEl || svgEl.tagName.toLowerCase() !== 'svg') {
        return null;
    }

    const root = elementFromNode(svgEl);
    if (!root) return null;

    if (!root.props.width) root.props.width = 100;
    if (!root.props.height) root.props.height = 100;

    return root;
}

export function isValidSvg(svg: string): boolean {
    return parseSvgToRn(svg) !== null;
}

function serializeProp(key: string, value: string | number): string {
    if (typeof value === 'number') return `${key}={${value}}`;
    return `${key}={"${escapeJsxString(String(value))}"}`;
}

function serializeElement(el: RnElement, indent: number): string {
    const pad = '  '.repeat(indent);
    const propsStr = Object.entries(el.props)
        .map(([k, v]) => serializeProp(k, v))
        .join(' ');

    if (el.children.length === 0) {
        return propsStr
            ? `${pad}<${el.tag} ${propsStr} />`
            : `${pad}<${el.tag} />`;
    }

    const childrenStr = el.children.map((c) => serializeElement(c, indent + 1)).join('\n');
    return propsStr
        ? `${pad}<${el.tag} ${propsStr}>\n${childrenStr}\n${pad}</${el.tag}>`
        : `${pad}<${el.tag}>\n${childrenStr}\n${pad}</${el.tag}>`;
}

function componentHeader(lang: OutputLang): string {
    if (lang === 'tsx') {
        return `import { Svg } from 'react-native-svg';\n\nexport default function SvgComponent(): JSX.Element {\n  return (\n`;
    }
    return `import { Svg } from 'react-native-svg';\n\nexport default function SvgComponent() {\n  return (\n`;
}

function componentFooter(lang: OutputLang): string {
    return lang === 'tsx' ? `\n  );\n}\n` : `\n  );\n}\n`;
}

export function generateRnCode(root: RnElement, lang: OutputLang): string {
    const body = serializeElement(root, 1);
    return componentHeader(lang) + body + componentFooter(lang);
}

export function convertSvg(svg: string, lang: OutputLang): { code: string; error: string | null } {
    if (!svg || !svg.trim()) {
        return { code: '', error: 'Please paste or upload an SVG.' };
    }
    const root = parseSvgToRn(svg);
    if (!root) {
        return { code: '', error: 'Invalid SVG: could not parse a root <svg> element.' };
    }
    return { code: generateRnCode(root, lang), error: null };
}
