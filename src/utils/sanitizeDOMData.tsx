import parse, {
  domToReact,
  Element,
  HTMLReactParserOptions,
} from "html-react-parser";
import type { ReactNode } from "react";

/**
 * Default parse options
 */
const defaultParseOptions: HTMLReactParserOptions = {
  replace: (domNode) => {
    if (domNode instanceof Element && domNode.attribs) {
      const attribs = domNode.attribs;
      let hasInvalidAttr = false;

      const validAttribs: Record<string, string> = {};
      for (const key in attribs) {
        // Filter out attribute names with invalid characters for React
        if (!/^[a-zA-Z0-9\-_:.]+$/.test(key)) {
          hasInvalidAttr = true;
          continue;
        }
        validAttribs[key] = attribs[key];
      }

      if (hasInvalidAttr) {
        const Tag = domNode.name as any;
        return (
          <Tag {...validAttribs}>
            {domToReact(domNode.children as any, defaultParseOptions)}
          </Tag>
        );
      }
    }
    return undefined;
  },
};

interface SanitizeDOMDataOptions extends HTMLReactParserOptions {}

/**
 * Sanitize + parse HTML string to ReactNode
 */
export default function sanitizeDOMData(
  htmlString: string,
  options: SanitizeDOMDataOptions = {}
): ReactNode {
  return parse(htmlString, {
    ...defaultParseOptions,
    ...options,
    trim: true,
  });
}
